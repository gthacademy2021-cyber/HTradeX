import { computeStats, bucketByPeriod, periodPnl, riskRewardOf } from "../src/lib/stats";
import type { Trade } from "../src/types/trade";

let n = 0;
function t(p: Partial<Trade>): Trade {
  n += 1;
  return {
    id: String(n), user_id: "u", pair: "NQ", side: "buy", status: "win", entry_price: null, exit_price: null,
    stop_loss: null, take_profit: null, risk_pct: null, reward_pct: null, lot_size: null, pnl: 0,
    session: null, broker: null, account_type: null, timeframe: null, trade_date: "2026-12-01", trade_time: null,
    notes: "", emotion_before: null, emotion_after: null, mistakes: "", lessons: "", confidence: null, rating: null,
    tags: [], is_favorite: false, screenshot_path: null,
    created_at: "2026-12-01T00:00:" + String(n).padStart(2, "0") + "Z", updated_at: "", ...p,
  };
}

let passed = 0;
function assert(cond: boolean, msg: string) {
  if (!cond) throw new Error("FAIL: " + msg);
  passed += 1;
  console.log("ok - " + msg);
}

const trades = [
  t({ trade_date: "2026-12-01", status: "win", pnl: 100, entry_price: 100, stop_loss: 90, take_profit: 130 }),
  t({ trade_date: "2026-12-02", status: "win", pnl: 50 }),
  t({ trade_date: "2026-12-03", status: "win", pnl: 80 }),
  t({ trade_date: "2026-12-04", status: "loss", pnl: -40 }),
  t({ trade_date: "2026-12-05", status: "loss", pnl: -60 }),
  t({ trade_date: "2026-12-08", status: "win", pnl: 120 }),
  t({ trade_date: "2026-12-09", status: "breakeven", pnl: 0 }),
  t({ trade_date: "2026-12-10", status: "win", pnl: 30 }),
  t({ trade_date: "2026-12-11", status: "win", pnl: 30 }),
  t({ trade_date: "2026-12-12", status: "win", pnl: 30 }),
  t({ trade_date: "2026-12-12", status: "win", pnl: 30 }),
  t({ trade_date: "2026-12-13", status: "open", pnl: 0 }),
];

const s = computeStats(trades);
assert(s.totalTrades === 12, "counts all trades");
assert(s.closedTrades === 11, "closed count excludes open trades");
assert(s.wins === 8 && s.losses === 2 && s.breakevens === 1, "wins, losses and breakeven are tallied");
assert(Math.abs(s.winRate - 80) < 1e-9, "win rate = wins / (wins + losses), breakeven excluded");
assert(Math.abs(s.lossRate - 20) < 1e-9, "loss rate is 20%");
assert(s.longestWinStreak === 4, "longest winning streak is 4");
assert(s.longestLossStreak === 2, "longest losing streak is 2");
assert(s.currentStreak === 4, "current streak is +4 (breakeven resets the run before it)");
assert(Math.abs((s.profitFactor ?? 0) - 4.7) < 1e-9, "profit factor = 470 gross profit / 100 gross loss");
assert(Math.abs((s.riskReward ?? 0) - 3) < 1e-9, "risk reward from prices = (130-100)/(100-90) = 3");
assert(s.tradingDays === 11, "trading days are distinct dates, including the open trade");
assert(Math.abs(s.netProfit - 370) < 1e-9, "net profit sums closed trade P&L to 370");
assert(Math.abs(s.totalProfit - 470) < 1e-9 && Math.abs(s.totalLoss + 100) < 1e-9, "total profit 470, total loss -100");

const losing = computeStats([t({ status: "loss", pnl: -20 }), t({ status: "loss", pnl: -20 })]);
assert(losing.currentStreak === -2, "current streak is -2 after two losses");
assert(losing.profitFactor === 0, "profit factor is 0 with no profit");

const empty = computeStats([]);
assert(empty.winRate === 0 && empty.profitFactor === null && empty.riskReward === null, "empty journal returns safe defaults");

const weekly = bucketByPeriod(trades, "weekly", "2026-12-13");
const weekOfNov30 = weekly.find((b) => b.key === "2026-11-30");
const weekOfDec7 = weekly.find((b) => b.key === "2026-12-07");
assert(!!weekOfNov30 && Math.abs(weekOfNov30.pnl - 130) < 1e-9 && weekOfNov30.trades === 5, "weekly bucket for Nov 30 week = 130 across 5 trades");
assert(!!weekOfDec7 && Math.abs(weekOfDec7.pnl - 240) < 1e-9, "weekly bucket for Dec 7 week = 240");
assert(weekly.length === 8, "weekly view shows 8 weeks");

const monthly = bucketByPeriod(trades, "monthly", "2026-12-13");
assert(monthly.length === 12 && monthly[11].key === "2026-12" && monthly[11].trades === 12, "monthly view ends on December with all 12 trades");

const yearly = bucketByPeriod(trades, "yearly", "2026-12-13");
assert(yearly.length === 5 && yearly[4].key === "2026", "yearly view ends on 2026");

assert(Math.abs(periodPnl(trades, "daily", "2026-12-12") - 60) < 1e-9, "daily P&L sums same-day trades");
assert(Math.abs(periodPnl(trades, "weekly", "2026-12-12") - 240) < 1e-9, "weekly P&L for the week of Dec 12 = 240");
assert(Math.abs(periodPnl(trades, "yearly", "2026-12-12") - 370) < 1e-9, "yearly P&L = 370");
assert(riskRewardOf(trades[0]) === 3, "riskRewardOf matches the manual calculation");

console.log("\nALL " + passed + " STATS TESTS PASSED");
