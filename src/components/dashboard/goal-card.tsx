"use client";

import { useState, useTransition } from "react";
import { motion } from "framer-motion";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/field";
import { formatMoney } from "@/lib/utils";
import { setGoal } from "@/app/(app)/dashboard/actions";
import type { Period } from "@/types/trade";

export function GoalCard({
  period,
  label,
  target,
  progress,
}: {
  period: Period;
  label: string;
  target: number | null;
  progress: number;
}) {
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const pct = target && target > 0 ? Math.min(100, Math.max(0, (progress / target) * 100)) : 0;
  const reached = target !== null && target > 0 && progress >= target;

  function onSubmit(formData: FormData) {
    formData.set("period", period);
    startTransition(async () => {
      const result = await setGoal(formData);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setError(null);
      setEditing(false);
    });
  }

  return (
    <div className="rounded-[var(--radius-card)] border border-white/[0.06] bg-card p-5 shadow-soft">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[13px] text-muted">{label}</p>
        <button
          type="button"
          onClick={() => setEditing((v) => !v)}
          aria-label={`Edit ${label.toLowerCase()} target`}
          className="grid size-7 place-items-center rounded-[10px] text-muted transition-colors hover:bg-white/[0.05] hover:text-text"
        >
          <Pencil className="size-3.5" aria-hidden />
        </button>
      </div>

      {editing ? (
        <form action={onSubmit} className="mt-3 flex flex-col gap-3">
          <div>
            <Label htmlFor={`target-${period}`}>Target P&amp;L</Label>
            <Input id={`target-${period}`} name="target_pnl" type="number" min={0} step="1" defaultValue={target ?? ""} placeholder="500" required />
          </div>
          {error ? <p className="text-xs text-danger">{error}</p> : null}
          <div className="flex gap-2">
            <Button type="submit" variant="gold" size="sm" pending={pending}>Save target</Button>
            <Button type="button" variant="ghost" size="sm" onClick={() => setEditing(false)}>Cancel</Button>
          </div>
        </form>
      ) : (
        <>
          <p className="mt-2 text-[22px] font-semibold tracking-tight num">
            <span className={progress < 0 ? "text-danger" : "text-text"}>{formatMoney(progress, true)}</span>
            <span className="text-[14px] font-normal text-muted"> of {target ? formatMoney(target) : "no target"}</span>
          </p>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/[0.06]" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-label={`${label} progress`}>
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#8a6d1f] via-gold to-gold-soft"
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <p className="mt-2 text-xs text-muted">
            {target === null || target === 0 ? "Set a target to track progress." : reached ? "Target reached." : `${Math.round(pct)}% there`}
          </p>
        </>
      )}
    </div>
  );
}
