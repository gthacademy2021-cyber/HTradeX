import type { Period, Trade } from "@/types/trade";

export type TradeStats = {
  totalTrades: number;
  closedTrades: number;
  wins: number;
  losses: number;
  breakevens: number;
  winRate: number;
  lossRate: number;
  profitFactor: number | null;
  riskReward: number | null;
  currentStreak: number;
  longestWinStreak: number;
  longestLossStreak: number;
  totalProfit: number;
  totalLoss: number;
  netProfit: number;
  tradingDays: number;
  bestTrade: number;
};

export function computeStats(trades: Trade[]): TradeStats {
  const closed = trades
    .filter((t) => t.status !== "open")
    .sort(byDateThenCreated);

  const wins = closed.filter((t) => t.status === "win").length;
  const losses = closed.filter((t) => t.status === "loss").length;
  const breakevens = closed.filter((t) => t.status === "breakeven").length;
  const decided = wins + losses;

  const totalProfit = sum(closed.filter((t) => t.pnl > 0).map((t) => t.pnl));
  const totalLoss = sum(closed.filter((t) => t.pnl < 0).map((t) => t.pnl));
  const netProfit = sum(closed.map((t) => t.pnl));

  const rrValues = trades
    .map((t) => riskRewardOf(t))
    .filter((v): v is number => v !== null);

  const streaks = computeStreaks(closed);
  const bestTrade = Math.max(
  ...closed.map((t) => Number(t.pnl ?? 0))
);

  return {
    totalTrades: trades.length,
    closedTrades: closed.length,
    wins,
    losses,
    breakevens,
    winRate: decided ? (wins / decided) * 100 : 0,
    lossRate: decided ? (losses / decided) * 100 : 0,
    profitFactor: totalLoss < 0 ? totalProfit / Math.abs(totalLoss) : null,
    riskReward: rrValues.length ? average(rrValues) : null,
    ...streaks,
    totalProfit,
    totalLoss,
    netProfit,
    tradingDays: new Set(trades.map((t) => t.trade_date)).size,
    bestTrade,
  };
}

/** Reward to risk from prices: distance to take profit divided by distance to stop. */
export function riskRewardOf(t: Trade): number | null {
  if (t.entry_price == null || t.stop_loss == null || t.take_profit == null) return null;
  const risk = Math.abs(t.entry_price - t.stop_loss);
  if (risk === 0) return null;
  return Math.abs(t.take_profit - t.entry_price) / risk;
}

function computeStreaks(closed: Trade[]) {
  let longestWinStreak = 0;
  let longestLossStreak = 0;
  let winRun = 0;
  let lossRun = 0;

  for (const t of closed) {
    if (t.status === "win") {
      winRun += 1;
      lossRun = 0;
    } else if (t.status === "loss") {
      lossRun += 1;
      winRun = 0;
    } else {
      winRun = 0;
      lossRun = 0;
    }
    longestWinStreak = Math.max(longestWinStreak, winRun);
    longestLossStreak = Math.max(longestLossStreak, lossRun);
  }

  // Current streak: positive for wins, negative for losses, counted from the latest trade.
  let currentStreak = 0;
  for (let i = closed.length - 1; i >= 0; i--) {
    const status = closed[i].status;
    if (status === "breakeven") break;
    if (currentStreak === 0) {
      currentStreak = status === "win" ? 1 : -1;
      continue;
    }
    if (currentStreak > 0 && status === "win") currentStreak += 1;
    else if (currentStreak < 0 && status === "loss") currentStreak -= 1;
    else break;
  }

  return { currentStreak, longestWinStreak, longestLossStreak };
}

export type Bucket = {
  key: string;
  label: string;
  pnl: number;
  trades: number;
};

const monthFmt = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
const dayFmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

/**
 * Buckets trades into the most recent periods ending at `today`.
 * Weekly: last 8 weeks (weeks start Monday). Monthly: last 12 months. Yearly: last 5 years.
 */
export function bucketByPeriod(trades: Trade[], period: Exclude<Period, "daily">, today: string): Bucket[] {
  const todayDate = parseIso(today);
  const buckets: Bucket[] = [];

  if (period === "weekly") {
    const start = startOfWeek(todayDate);
    for (let i = 7; i >= 0; i--) {
      const d = new Date(start);
      d.setUTCDate(d.getUTCDate() - i * 7);
      const key = toIso(d);
      buckets.push({ key, label: dayFmt.format(d), pnl: 0, trades: 0 });
    }
    for (const t of trades) {
      const b = buckets.find((x) => x.key === toIso(startOfWeek(parseIso(t.trade_date))));
      if (b) {
        b.pnl += t.pnl;
        b.trades += 1;
      }
    }
  }

  if (period === "monthly") {
    for (let i = 11; i >= 0; i--) {
      const d = new Date(Date.UTC(todayDate.getUTCFullYear(), todayDate.getUTCMonth() - i, 1));
      buckets.push({ key: monthKey(d), label: monthFmt.format(d), pnl: 0, trades: 0 });
    }
    for (const t of trades) {
      const b = buckets.find((x) => x.key === t.trade_date.slice(0, 7));
      if (b) {
        b.pnl += t.pnl;
        b.trades += 1;
      }
    }
  }

  if (period === "yearly") {
    const year = todayDate.getUTCFullYear();
    for (let y = year - 4; y <= year; y++) {
      buckets.push({ key: String(y), label: String(y), pnl: 0, trades: 0 });
    }
    for (const t of trades) {
      const b = buckets.find((x) => x.key === t.trade_date.slice(0, 4));
      if (b) {
        b.pnl += t.pnl;
        b.trades += 1;
      }
    }
  }

  return buckets.map((b) => ({ ...b, pnl: round2(b.pnl) }));
}

/** Total P&L inside the period that contains `today`, used for goal progress. */
export function periodPnl(trades: Trade[], period: Period, today: string): number {
  const t0 = parseIso(today);
  const weekKey = toIso(startOfWeek(t0));
  const monthPrefix = today.slice(0, 7);
  const yearPrefix = today.slice(0, 4);

  const inPeriod = trades.filter((t) => {
    if (t.status === "open") return false;
    switch (period) {
      case "daily":
        return t.trade_date === today;
      case "weekly":
        return toIso(startOfWeek(parseIso(t.trade_date))) === weekKey;
      case "monthly":
        return t.trade_date.startsWith(monthPrefix);
      case "yearly":
        return t.trade_date.startsWith(yearPrefix);
    }
  });

  return round2(sum(inPeriod.map((t) => t.pnl)));
}

export function periodLabel(period: Period) {
  return { daily: "Today", weekly: "This week", monthly: "This month", yearly: "This year" }[period];
}

function parseIso(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function toIso(d: Date) {
  return d.toISOString().slice(0, 10);
}

function monthKey(d: Date) {
  return toIso(d).slice(0, 7);
}

function startOfWeek(d: Date) {
  const copy = new Date(d);
  const diff = (copy.getUTCDay() + 6) % 7;
  copy.setUTCDate(copy.getUTCDate() - diff);
  return copy;
}

function byDateThenCreated(a: Trade, b: Trade) {
  if (a.trade_date !== b.trade_date) return a.trade_date < b.trade_date ? -1 : 1;
  return a.created_at < b.created_at ? -1 : 1;
}

function sum(values: number[]) {
  return values.reduce((acc, v) => acc + v, 0);
}

function average(values: number[]) {
  return sum(values) / values.length;
}

function round2(n: number) {
  return Math.round(n * 100) / 100;
}
