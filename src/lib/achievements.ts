import type { TradeStats } from "@/lib/stats";

export type Achievement = {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
};

export function buildAchievements(stats: TradeStats, tradingDays: number): Achievement[] {
  const decided = stats.wins + stats.losses;
  return [
    {
      id: "first-entry",
      title: "First entry",
      description: "Log your first trade",
      unlocked: stats.totalTrades >= 1,
    },
    {
      id: "ten-trades",
      title: "Building the record",
      description: "Journal 10 trades",
      unlocked: stats.totalTrades >= 10,
    },
    {
      id: "five-streak",
      title: "Clean run",
      description: "Win 5 trades in a row",
      unlocked: stats.longestWinStreak >= 5,
    },
    {
      id: "consistent",
      title: "Consistent edge",
      description: "Hold a 50% win rate over 20 decided trades",
      unlocked: decided >= 20 && stats.winRate >= 50,
    },
    {
      id: "profit-factor",
      title: "Asymmetric",
      description: "Reach a profit factor of 1.5 or better",
      unlocked: stats.profitFactor !== null && stats.profitFactor >= 1.5 && decided >= 10,
    },
    {
      id: "thirty-days",
      title: "Showing up",
      description: "Trade on 30 different days",
      unlocked: tradingDays >= 30,
    },
  ];
}
