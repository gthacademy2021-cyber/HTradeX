"use client";

import { motion } from "framer-motion";
import { formatPct } from "@/lib/utils";

export function WinRateRing({ winRate, wins, losses, breakevens }: { winRate: number; wins: number; losses: number; breakevens: number }) {
  const size = 168;
  const stroke = 12;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(Math.max(winRate, 0), 100);
  const offset = circumference * (1 - clamped / 100);

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-8">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`Win rate ${formatPct(winRate)}`}>
          <defs>
            <linearGradient id="ring-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e9cf74" />
              <stop offset="100%" stopColor="#b8912a" />
            </linearGradient>
          </defs>
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={stroke} />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="url(#ring-gold)"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[30px] font-semibold tracking-tight text-text num">{formatPct(winRate, 0)}</span>
          <span className="text-xs text-muted">win rate</span>
        </div>
      </div>

      <dl className="grid w-full grid-cols-3 gap-3 sm:w-auto sm:grid-cols-1 sm:gap-4">
        <Row term="Wins" value={wins} dot="bg-success" />
        <Row term="Losses" value={losses} dot="bg-danger" />
        <Row term="Breakeven" value={breakevens} dot="bg-muted" />
      </dl>
    </div>
  );
}

function Row({ term, value, dot }: { term: string; value: number; dot: string }) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
      <span className={`size-2 rounded-full ${dot} sm:order-first`} aria-hidden />
      <dt className="text-[13px] text-muted">{term}</dt>
      <dd className="text-[17px] font-medium text-text num sm:ml-auto">{value}</dd>
    </div>
  );
}
