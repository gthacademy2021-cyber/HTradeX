import Link from "next/link";
import type { Metadata } from "next";
import { Check, Lock } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { bucketByPeriod, computeStats, periodPnl } from "@/lib/stats";
import { buildAchievements } from "@/lib/achievements";
import { quoteForDate } from "@/lib/quotes";
import { cn, formatMoney, formatRatio, formatTradeDate, todayIso } from "@/lib/utils";
import type { Goal, Period, Trade } from "@/types/trade";
import { StatCard } from "@/components/dashboard/stat-card";
import { CountUp } from "@/components/dashboard/count-up";
import { WinRateRing } from "@/components/dashboard/win-rate-ring"/*  */;
import { PeriodChart } from "@/components/dashboard/period-chart";
import { GoalCard } from "@/components/dashboard/goal-card";
import { StatusBadge } from "@/components/trades/status-badge";

export const metadata: Metadata = { title: "Dashboard" };
export const dynamic = "force-dynamic";

const goalPeriods: { period: Period; label: string }[] = [
  { period: "daily", label: "Today's goal" },
  { period: "weekly", label: "Weekly goal" },
  { period: "monthly", label: "Monthly goal" },
  { period: "yearly", label: "Yearly goal" },
];

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const today = todayIso();
  const [{ data: tradeRows }, { data: goalRows }] = await Promise.all([
    supabase
      .from("trades")
      .select("*")
      .order("trade_date", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(5000),
    supabase.from("goals").select("period,target_pnl"),
  ]);

  const trades = (tradeRows ?? []) as Trade[];
  const goals = (goalRows ?? []) as Goal[];
  const stats = computeStats(trades);
  const achievements = buildAchievements(stats, stats.tradingDays);
  const charts = {
    weekly: bucketByPeriod(trades, "weekly", today),
    monthly: bucketByPeriod(trades, "monthly", today),
    yearly: bucketByPeriod(trades, "yearly", today),
  };
  const firstName = String(user?.user_metadata?.display_name ?? "").trim().split(/\s+/)[0];
  const recent = trades.slice(0, 5);

  const streakHint =
    stats.currentStreak > 0
      ? `${stats.currentStreak} winning in a row`
      : stats.currentStreak < 0
        ? `${Math.abs(stats.currentStreak)} losing in a row`
        : "No streak yet";

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[32px] font-semibold tracking-tight sm:text-[36px]">
            {firstName ? `Welcome back, ${firstName}` : "Welcome back"}
          </h1>
          <p className="mt-1.5 text-[15px] text-muted">
            {stats.totalTrades === 0
              ? "Log your first trade to see your numbers here."
              : `${stats.totalTrades} trades across ${stats.tradingDays} trading ${stats.tradingDays === 1 ? "day" : "days"}.`}
          </p>
        </div>
        <Link
          href="/trades/new"
          className="gold-glow inline-flex h-11 items-center justify-center rounded-[16px] border border-gold/25 bg-gold/10 px-5 text-[14px] font-medium text-gold-soft sm:self-auto"
        >
          Log a trade
        </Link>
      </header>

      <section className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
        <div className="relative overflow-hidden rounded-[var(--radius-panel)] border border-white/[0.06] bg-card p-7 shadow-soft">
          <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-gold/10 blur-3xl" aria-hidden />
          <p className="text-[13px] text-muted">Net profit</p>
          <p className={cn("mt-3 text-[44px] font-semibold tracking-tight num sm:text-[52px]", stats.netProfit < 0 ? "text-danger" : "text-text")}>
            <CountUp value={stats.netProfit} kind="signed-money" />
          </p>
          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/[0.06] pt-6">
            <div>
              <p className="text-[13px] text-muted">Total profit</p>
              <p className="mt-1 text-lg font-medium text-success num">{formatMoney(stats.totalProfit, true)}</p>
            </div>
            <div>
              <p className="text-[13px] text-muted">Total loss</p>
              <p className="mt-1 text-lg font-medium text-danger num">{formatMoney(stats.totalLoss)}</p>
            </div>
          </div>
        </div>

        <div className="rounded-[var(--radius-panel)] border border-white/[0.06] bg-card p-7 shadow-soft">
          <p className="text-[13px] text-muted">Win rate</p>
          <p className="mb-6 mt-1 text-[13px] text-muted/80">Breakeven trades are left out of the rate.</p>
          <WinRateRing winRate={stats.winRate} wins={stats.wins} losses={stats.losses} breakevens={stats.breakevens} />
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Total trades">
          <CountUp value={stats.totalTrades} kind="int" />
        </StatCard>
        <StatCard label="Loss rate" hint={`${stats.losses} losing trades`} tone="danger">
          <CountUp value={stats.lossRate} kind="pct" />
        </StatCard>
        <StatCard label="Profit factor" hint="Gross profit over gross loss" tone="gold">
          {stats.profitFactor === null ? <span className="text-muted">—</span> : <CountUp value={stats.profitFactor} kind="ratio" />}
        </StatCard>
        <StatCard label="Risk reward" hint="Average, from entry, stop and target" tone="accent">
          {stats.riskReward === null ? (
            <span className="text-muted">—</span>
          ) : (
            <span className="num">
              1:<CountUp value={stats.riskReward} kind="ratio" />
            </span>
          )}
        </StatCard>
      </section>

      <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Current streak" hint={streakHint} tone={stats.currentStreak < 0 ? "danger" : stats.currentStreak > 0 ? "success" : "neutral"}>
          <CountUp value={stats.currentStreak} kind="signed-int" />
        </StatCard>
        <StatCard label="Longest winning streak" tone="success">
          <CountUp value={stats.longestWinStreak} kind="int" />
        </StatCard>
        <StatCard label="Longest losing streak" tone="danger">
          <CountUp value={stats.longestLossStreak} kind="int" />
        </StatCard>
        <StatCard label="Trading days">
          <CountUp value={stats.tradingDays} kind="int" />
        </StatCard>
      </section>

      <section className="rounded-[var(--radius-panel)] border border-white/[0.06] bg-card p-6 shadow-soft sm:p-7">
        <div className="mb-6">
          <h2 className="text-[17px] font-semibold">Performance</h2>
          <p className="mt-1 text-sm text-muted">Net profit and loss by week, month or year.</p>
        </div>
        <PeriodChart data={charts} />
      </section>

      <section>
        <div className="mb-4">
          <h2 className="text-[17px] font-semibold">Goal progress</h2>
          <p className="mt-1 text-sm text-muted">Net P&amp;L against the targets you set.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {goalPeriods.map(({ period, label }) => {
            const target = goals.find((g) => g.period === period)?.target_pnl ?? null;
            return (
              <GoalCard
                key={period}
                period={period}
                label={label}
                target={target}
                progress={periodPnl(trades, period, today)}
              />
            );
          })}
        </div>
        <p className="mt-3 text-xs text-muted">Each period starts fresh, so progress resets when the day, week, month or year changes.</p>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <div className="rounded-[var(--radius-panel)] border border-white/[0.06] bg-card p-6 shadow-soft sm:p-7">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-[17px] font-semibold">Recent trades</h2>
            <Link href="/trades" className="text-sm text-muted transition-colors hover:text-text">
              View journal
            </Link>
          </div>
          {recent.length === 0 ? (
            <EmptyTrades />
          ) : (
            <ul className="divide-y divide-white/[0.06]">
              {recent.map((t) => (
                <li key={t.id} className="flex items-center gap-4 py-3.5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] font-medium">
                      {t.pair} <span className="font-normal text-muted">· {t.side === "buy" ? "Buy" : "Sell"}</span>
                    </p>
                    <p className="text-xs text-muted">{formatTradeDate(t.trade_date)}</p>
                  </div>
                  <StatusBadge status={t.status} />
                  <span className={cn("w-24 text-right text-[15px] num", t.pnl > 0 ? "text-success" : t.pnl < 0 ? "text-danger" : "text-muted")}>
                    {formatMoney(t.pnl, true)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-col gap-5">
          <div className="rounded-[var(--radius-panel)] border border-white/[0.06] bg-card p-6 shadow-soft">
            <h2 className="text-[17px] font-semibold">Achievements</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {achievements.map((a) => (
                <li key={a.id} className="flex items-start gap-3">
                  <span className={cn("mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border", a.unlocked ? "border-gold/40 bg-gold/10 text-gold-soft" : "border-white/10 text-muted/60")}>
                    {a.unlocked ? <Check className="size-3.5" aria-hidden /> : <Lock className="size-3" aria-hidden />}
                  </span>
                  <div>
                    <p className={cn("text-[14px] font-medium", !a.unlocked && "text-muted")}>{a.title}</p>
                    <p className="text-xs text-muted">{a.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <blockquote className="rounded-[var(--radius-panel)] border border-gold/15 bg-gradient-to-br from-gold/[0.08] to-transparent p-6">
            <p className="text-[15px] leading-relaxed text-text/90">{quoteForDate(today)}</p>
          </blockquote>
        </div>
      </section>
    </div>
  );
}

function EmptyTrades() {
  return (
    <div className="flex flex-col items-start gap-3 py-6">
      <p className="text-[15px] text-text/90">No trades yet.</p>
      <p className="text-sm text-muted">Each entry you log feeds the win rate, streaks and charts above.</p>
      <Link href="/trades/new" className="mt-2 text-sm text-gold-soft transition-colors hover:text-gold">
        Log your first trade
      </Link>
    </div>
  );
}
