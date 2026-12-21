"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { Search } from "lucide-react";
import { Input, Select } from "@/components/ui/field";

export function TradeControls({ defaults }: { defaults: { q: string; status: string; sort: string } }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [query, setQuery] = useState(defaults.q);
  const [, startTransition] = useTransition();

  function update(next: Record<string, string>) {
    const sp = new URLSearchParams(params.toString());
    Object.entries(next).forEach(([k, v]) => {
      if (v) sp.set(k, v);
      else sp.delete(k);
    });
    sp.delete("page");
    startTransition(() => router.replace(`${pathname}?${sp.toString()}`, { scroll: false }));
  }

  // Debounce search so typing does not fire a request on every key.
  useEffect(() => {
    if (query === defaults.q) return;
    const id = setTimeout(() => update({ q: query.trim() }), 280);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
        <Input
          aria-label="Search trades"
          placeholder="Search pair, notes or tags"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-10"
        />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:flex">
        <Select aria-label="Filter by status" defaultValue={defaults.status} onChange={(e) => update({ status: e.target.value })} className="sm:w-40">
          <option value="">All results</option>
          <option value="open">Open</option>
          <option value="win">Wins</option>
          <option value="loss">Losses</option>
          <option value="breakeven">Breakeven</option>
        </Select>
        <Select aria-label="Sort trades" defaultValue={defaults.sort} onChange={(e) => update({ sort: e.target.value })} className="sm:w-44">
          <option value="date_desc">Newest first</option>
          <option value="date_asc">Oldest first</option>
          <option value="pnl_desc">Highest P&amp;L</option>
          <option value="pnl_asc">Lowest P&amp;L</option>
          <option value="pair_asc">Pair A to Z</option>
        </Select>
      </div>
    </div>
  );
}
