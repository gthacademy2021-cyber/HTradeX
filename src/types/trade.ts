export type TradeStatus = "open" | "win" | "loss" | "breakeven";
export type TradeSide = "buy" | "sell";
export type Period = "daily" | "weekly" | "monthly" | "yearly";

export type Trade = {
  id: string;
  user_id: string;
  pair: string;
  side: TradeSide;
  status: TradeStatus;
  entry_price: number | null;
  exit_price: number | null;
  stop_loss: number | null;
  take_profit: number | null;
  risk_pct: number | null;
  reward_pct: number | null;
  lot_size: number | null;
  pnl: number;
  session: string | null;
  broker: string | null;
  account_type: string | null;
  timeframe: string | null;
  trade_date: string;
  trade_time: string | null;
  notes: string;
  emotion_before: string | null;
  emotion_after: string | null;
  mistakes: string;
  lessons: string;
  confidence: number | null;
  rating: number | null;
  tags: string[];
  is_favorite: boolean;
  screenshot_path: string | null;
  created_at: string;
  updated_at: string;
};

export type Goal = {
  period: Period;
  target_pnl: number;
};
