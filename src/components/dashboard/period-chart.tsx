"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn, formatMoney } from "@/lib/utils";
import type { Bucket } from "@/lib/stats";

type Range = "weekly" | "monthly" | "yearly";

const ranges: { id: Range; label: string }[] = [
  { id: "weekly", label: "Weekly" },
  { id: "monthly", label: "Monthly" },
  { id: "yearly", label: "Yearly" },
];

export function PeriodChart({ data }: { data: Record<Range, Bucket[]> }) {
  const [range, setRange] = useState<Range>("monthly");
  const buckets = data[range];
  const max = Math.max(1, ...buckets.map((b) => Math.abs(b.pnl)));
  const total = buckets.reduce((acc, b) => acc + b.pnl, 0);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[13px] text-muted">Net P&amp;L in this range</p>
          <p className={cn("mt-1 text-2xl font-semibold tracking-tight num", total >= 0 ? "text-success" : "text-danger")}>
            {formatMoney(total, true)}
          </p>
        </div>
        <div role="tablist" aria-label="Chart range" className="inline-flex rounded-[14px] border border-white/[0.06] bg-black/20 p-1">
          {ranges.map((r) => (
            <button
              key={r.id}
              role="tab"
              aria-selected={range === r.id}
              onClick={() => setRange(r.id)}
              className={cn(
                "h-8 rounded-[10px] px-3.5 text-[13px] transition-colors",
                range === r.id ? "bg-white/[0.08] text-text" : "text-muted hover:text-text",
              )}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 flex h-44 items-end gap-2 sm:gap-3" role="img" aria-label={`${range} net P&L bars`}>
        {buckets.map((b, i) => {
          const height = Math.max(3, (Math.abs(b.pnl) / max) * 100);
          const positive = b.pnl >= 0;
          return (
            <div key={`${range}-${b.key}`} className="group relative flex h-full flex-1 flex-col justify-end">
              <div className="pointer-events-none absolute -top-2 left-1/2 z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-[10px] border border-white/10 bg-[#0d1219] px-2.5 py-1.5 text-xs opacity-0 shadow-soft transition-opacity group-hover:opacity-100">
                <span className="block text-muted">{b.label}</span>
                <span className="num text-text">{formatMoney(b.pnl, true)}</span>
                <span className="block text-muted">{b.trades} trades</span>
              </div>
              <motion.div
                className={cn(
                  "w-full rounded-t-[10px] rounded-b-[4px]",
                  b.trades === 0 && "bg-white/[0.04]",
                  b.trades > 0 && positive && "bg-gradient-to-t from-success/30 to-success/80",
                  b.trades > 0 && !positive && "bg-gradient-to-t from-danger/30 to-danger/80",
                )}
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 0.7, delay: i * 0.03, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex gap-2 sm:gap-3">
        {buckets.map((b) => (
          <span key={`lbl-${range}-${b.key}`} className="flex-1 truncate text-center text-[11px] text-muted">
            {b.label}
          </span>
        ))}
      </div>
    </div>
  );
}
