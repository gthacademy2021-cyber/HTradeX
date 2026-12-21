import Link from "next/link";
import { cn } from "@/lib/utils";

export function Pagination({ page, totalPages, buildHref }: { page: number; totalPages: number; buildHref: (p: number) => string }) {
  if (totalPages <= 1) return null;
  return (
    <nav aria-label="Pagination" className="flex items-center justify-between gap-4 pt-4">
      <Link
        href={buildHref(Math.max(1, page - 1))}
        aria-disabled={page <= 1}
        className={cn("h-9 rounded-[12px] border border-white/[0.08] px-4 text-sm leading-9 text-text transition-colors hover:border-gold/40", page <= 1 && "pointer-events-none opacity-40")}
      >
        Previous
      </Link>
      <span className="text-sm text-muted num">
        Page {page} of {totalPages}
      </span>
      <Link
        href={buildHref(Math.min(totalPages, page + 1))}
        aria-disabled={page >= totalPages}
        className={cn("h-9 rounded-[12px] border border-white/[0.08] px-4 text-sm leading-9 text-text transition-colors hover:border-gold/40", page >= totalPages && "pointer-events-none opacity-40")}
      >
        Next
      </Link>
    </nav>
  );
}
