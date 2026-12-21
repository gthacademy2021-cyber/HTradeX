"use client";

import { useEffect, useState } from "react";
import { animate } from "framer-motion";
import { formatMoney, formatPct, formatRatio } from "@/lib/utils";

export type CountFormat = "money" | "signed-money" | "pct" | "ratio" | "int" | "signed-int";

function format(value: number, kind: CountFormat) {
  switch (kind) {
    case "money":
      return formatMoney(value);
    case "signed-money":
      return formatMoney(value, true);
    case "pct":
      return formatPct(value);
    case "ratio":
      return formatRatio(value);
    case "int":
      return Math.round(value).toLocaleString("en-US");
    case "signed-int":
      return `${value > 0 ? "+" : ""}${Math.round(value)}`;
  }
}

/** Animates a number from zero to its value once it scrolls into the page. */
export function CountUp({ value, kind, className }: { value: number; kind: CountFormat; className?: string }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [value]);

  return <span className={className}>{format(display, kind)}</span>;
}
