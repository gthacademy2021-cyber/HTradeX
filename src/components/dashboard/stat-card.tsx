import { cn } from "@/lib/utils";

type Tone = "neutral" | "gold" | "success" | "danger" | "accent";

const toneRing: Record<Tone, string> = {
  neutral: "",
  gold: "before:bg-gold/70",
  success: "before:bg-success/70",
  danger: "before:bg-danger/70",
  accent: "before:bg-accent/70",
};

export function StatCard({
  label,
  children,
  hint,
  tone = "neutral",
  className,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
  tone?: Tone;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "gold-glow relative overflow-hidden rounded-[var(--radius-card)] border border-white/[0.06] bg-card p-5 shadow-soft",
        "before:absolute before:left-5 before:top-0 before:h-[2px] before:w-10 before:rounded-full",
        toneRing[tone],
        className,
      )}
    >
      <p className="text-[13px] text-muted">{label}</p>
      <div className="mt-2 text-[28px] font-semibold tracking-tight text-text num">{children}</div>
      {hint ? <p className="mt-1.5 text-xs text-muted">{hint}</p> : null}
    </div>
  );
}
