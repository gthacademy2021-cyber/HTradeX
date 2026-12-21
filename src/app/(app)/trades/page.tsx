import Link from "next/link";
import type { Metadata } from "next";
import { Suspense } from "react";
import { Plus, Star } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { cn, formatMoney, formatTradeDate } from "@/lib/utils";
import type { Trade, TradeStatus } from "@/types/trade";
import { TradeControls } from "@/components/trades/trade-controls";
import { RowActions } from "@/components/trades/row-actions";
import { StatusBadge } from "@/components/trades/status-badge";
import { Pagination } from "@/components/trades/pagination";

export const metadata: Metadata = { title: "Trade journal" };
export const dynamic = "force-dynamic";

const PAGE_SIZE = 12;
const STATUSES: TradeStatus[] = ["open", "win", "loss", "breakeven"];

const SORTS: Record<string, { column: string; ascending: boolean }> = {
  date_desc: { column: "trade_date", ascending: false },
  date_asc: { column: "trade_date", ascending: true },
  pnl_desc: { column: "pnl", ascending: false },
  pnl_asc: { column: "pnl", ascending: true },
  pair_asc: { column: "pair", ascending: true },
};

type SearchParams = Promise<{ q?: string; status?: string; sort?: string; page?: string }>;

// Strip characters that would change the PostgREST filter expression.
function cleanQuery(raw: string) {
  return raw.replace(/[^\p{L}\p{N} .\-_/]/gu, "").slice(0, 40).trim();
}

export default async function TradesPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const q = cleanQuery(sp.q ?? "");
  const status = STATUSES.includes(sp.status as TradeStatus) ? (sp.status as TradeStatus) : "";
  const sort = sp.sort && SORTS[sp.sort] ? sp.sort : "date_desc";
  const page = Math.max(1, Number.parseInt(sp.page ?? "1", 10) || 1);
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  const supabase = await createClient();
  let query = supabase.from("trades").select("*", { count: "exact" });
  if (q) query = query.or(`pair.ilike.%${q}%,notes.ilike.%${q}%`);
  if (status) query = query.eq("status", status);

  const order = SORTS[sort];
  const { data, count } = await query
    .order(order.column, { ascending: order.ascending })
    .order("created_at", { ascending: false })
    .range(from, to);

  const trades = (data ?? []) as Trade[];
  const total = count ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const filtersActive = Boolean(q || status);

  const buildHref = (p: number) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (status) params.set("status", status);
    if (sort !== "date_desc") params.set("sort", sort);
    if (p > 1) params.set("page", String(p));
    const qs = params.toString();
    return qs ? `/trades?${qs}` : "/trades";
  };

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[32px] font-semibold tracking-tight">Trade journal</h1>
          <p className="mt-1.5 text-[15px] text-muted">
            {total === 0 && !filtersActive ? "Nothing logged yet." : `${total} ${total === 1 ? "trade" : "trades"}${filtersActive ? " match" : " logged"}.`}
          </p>
        </div>
        <Link
          href="/trades/new"
          className="gold-glow inline-flex h-11 items-center justify-center gap-2 rounded-[16px] border border-gold/25 bg-gold/10 px-5 text-[14px] font-medium text-gold-soft"
        >
          <Plus className="size-4" aria-hidden /> Log a trade
        </Link>
      </header>

      <Suspense fallback={<div className="h-11" />}>
        <TradeControls defaults={{ q, status, sort }} />
      </Suspense>

      {trades.length === 0 ? (
        <div className="rounded-[var(--radius-panel)] border border-dashed border-white/10 px-6 py-16 text-center">
          <p className="text-[17px] font-medium">{filtersActive ? "No trades match these filters." : "Your journal is empty."}</p>
          <p className="mt-2 text-sm text-muted">
            {filtersActive ? "Try a different search or clear the filters." : "Log a trade with its entry, stop and reasoning to start building your record."}
          </p>
          {!filtersActive ? (
            <Link href="/trades/new" className="mt-6 inline-flex h-10 items-center rounded-[14px] border border-gold/25 bg-gold/10 px-4 text-sm text-gold-soft">
              Log your first trade
            </Link>
          ) : null}
        </div>
      ) : (
        <>
          <div className="hidden overflow-hidden rounded-[var(--radius-panel)] border border-white/[0.06] bg-card shadow-soft md:block">
            <table className="w-full text-left">
              <thead className="border-b border-white/[0.06] text-[13px] text-muted">
                <tr>
                  <th scope="col" className="px-5 py-3.5 font-normal">Date</th>
                  <th scope="col" className="px-5 py-3.5 font-normal">Pair</th>
                  <th scope="col" className="px-5 py-3.5 font-normal">Session</th>
                  <th scope="col" className="px-5 py-3.5 font-normal">Status</th>
                  <th scope="col" className="px-5 py-3.5 text-right font-normal">P&amp;L</th>
                  <th scope="col" className="px-5 py-3.5 text-right font-normal">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {trades.map((t) => (
                  <tr key={t.id} className="transition-colors hover:bg-white/[0.02]">
                    <td className="px-5 py-4 text-[14px] text-muted">{formatTradeDate(t.trade_date)}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <Link href={`/trades/${t.id}/edit`} className="text-[15px] font-medium hover:text-gold-soft">
                          {t.pair}
                        </Link>
                        <span className={cn("text-xs", t.side === "buy" ? "text-success" : "text-danger")}>{t.side === "buy" ? "Buy" : "Sell"}</span>
                        {t.is_favorite ? <Star className="size-3.5 fill-gold text-gold" aria-label="Favorite" /> : null}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-[14px] text-muted">{t.session ?? "—"}</td>
                    <td className="px-5 py-4"><StatusBadge status={t.status} /></td>
                    <td className={cn("px-5 py-4 text-right text-[15px] num", t.pnl > 0 ? "text-success" : t.pnl < 0 ? "text-danger" : "text-muted")}>
                      {formatMoney(t.pnl, true)}
                    </td>
                    <td className="px-3 py-3">
                      <RowActions id={t.id} favorite={t.is_favorite} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="flex flex-col gap-3 md:hidden">
            {trades.map((t) => (
              <li key={t.id} className="rounded-[var(--radius-card)] border border-white/[0.06] bg-card p-4 shadow-soft">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link href={`/trades/${t.id}/edit`} className="flex items-center gap-2 text-[15px] font-medium">
                      {t.pair}
                      {t.is_favorite ? <Star className="size-3.5 fill-gold text-gold" aria-label="Favorite" /> : null}
                    </Link>
                    <p className="mt-0.5 text-xs text-muted">{formatTradeDate(t.trade_date)} · {t.side === "buy" ? "Buy" : "Sell"}</p>
                  </div>
                  <span className={cn("text-[15px] num", t.pnl > 0 ? "text-success" : t.pnl < 0 ? "text-danger" : "text-muted")}>
                    {formatMoney(t.pnl, true)}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <StatusBadge status={t.status} />
                  <RowActions id={t.id} favorite={t.is_favorite} />
                </div>
              </li>
            ))}
          </ul>

          <Pagination page={page} totalPages={totalPages} buildHref={buildHref} />
        </>
      )}
    </div>
  );
}
