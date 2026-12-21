import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import type { Trade } from "@/types/trade";
import { TradeForm } from "@/components/trades/trade-form";
import { updateTrade } from "../../actions";

export const metadata: Metadata = { title: "Edit trade" };

export default async function EditTradePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();

  const supabase = await createClient();
  const { data } = await supabase.from("trades").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();

  const trade = data as Trade;
  let screenshotUrl: string | null = null;
  if (trade.screenshot_path) {
    const { data: signed } = await supabase.storage.from("screenshots").createSignedUrl(trade.screenshot_path, 60 * 60);
    screenshotUrl = signed?.signedUrl ?? null;
  }

  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-[32px] font-semibold tracking-tight">Edit trade</h1>
        <p className="mt-1.5 text-[15px] text-muted">{trade.pair} · {trade.trade_date}</p>
      </header>
      <TradeForm mode="edit" trade={trade} screenshotUrl={screenshotUrl} action={updateTrade.bind(null, trade.id)} />
    </div>
  );
}
