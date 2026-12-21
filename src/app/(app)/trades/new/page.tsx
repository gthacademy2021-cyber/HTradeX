import type { Metadata } from "next";
import { TradeForm } from "@/components/trades/trade-form";
import { createTrade } from "../actions";

export const metadata: Metadata = { title: "Log a trade" };

export default function NewTradePage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-[32px] font-semibold tracking-tight">Log a trade</h1>
        <p className="mt-1.5 text-[15px] text-muted">Record the setup, the numbers and what you were thinking.</p>
      </header>
      <TradeForm mode="create" action={createTrade} />
    </div>
  );
}
