import { cn } from "@/lib/utils";
import type { TradeStatus } from "@/types/trade";

const styles: Record<TradeStatus, { label: string; cls: string }> = {
  open: { label: "Open", cls: "border-accent/25 bg-accent/10 text-[#8bbcff]" },
  win: { label: "Win", cls: "border-success/25 bg-success/10 text-success" },
  loss: { label: "Loss", cls: "border-danger/25 bg-danger/10 text-danger" },
  breakeven: { label: "Breakeven", cls: "border-white/10 bg-white/[0.04] text-muted" },
};

export function StatusBadge({ status }: { status: TradeStatus }) {
  const s = styles[status];
  return (
    <span className={cn("inline-flex h-6 items-center rounded-full border px-2.5 text-xs font-medium", s.cls)}>
      {s.label}
    </span>
  );
}
