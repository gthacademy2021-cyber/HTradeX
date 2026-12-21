"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { Copy, Pencil, Star, Trash2 } from "lucide-react";
import { deleteTrade, duplicateTrade, toggleFavorite } from "@/app/(app)/trades/actions";
import { cn } from "@/lib/utils";

const iconBtn =
  "grid size-8 place-items-center rounded-[10px] text-muted transition-colors hover:bg-white/[0.05] hover:text-text disabled:opacity-40";

export function RowActions({ id, favorite }: { id: string; favorite: boolean }) {
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();

  if (confirming) {
    return (
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={pending}
          onClick={() => startTransition(() => deleteTrade(id))}
          className="h-8 rounded-[10px] border border-danger/30 px-3 text-xs text-danger transition-colors hover:bg-danger/10"
        >
          Delete
        </button>
        <button type="button" onClick={() => setConfirming(false)} className="h-8 rounded-[10px] px-3 text-xs text-muted hover:text-text">
          Keep
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-end gap-0.5">
      <button
        type="button"
        aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
        aria-pressed={favorite}
        disabled={pending}
        onClick={() => startTransition(() => toggleFavorite(id, !favorite))}
        className={cn(iconBtn, favorite && "text-gold hover:text-gold-soft")}
      >
        <Star className={cn("size-4", favorite && "fill-current")} aria-hidden />
      </button>
      <button type="button" aria-label="Duplicate trade" disabled={pending} onClick={() => startTransition(() => duplicateTrade(id))} className={iconBtn}>
        <Copy className="size-4" aria-hidden />
      </button>
      <Link href={`/trades/${id}/edit`} aria-label="Edit trade" className={iconBtn}>
        <Pencil className="size-4" aria-hidden />
      </Link>
      <button type="button" aria-label="Delete trade" disabled={pending} onClick={() => setConfirming(true)} className={cn(iconBtn, "hover:text-danger")}>
        <Trash2 className="size-4" aria-hidden />
      </button>
    </div>
  );
}
