import { z } from "zod";

const optionalNumber = z.preprocess(
  (v) => (v === "" || v === null || v === undefined ? null : Number(v)),
  z.number().finite().nullable(),
);

const optionalText = (max: number) =>
  z.preprocess((v) => (typeof v === "string" && v.trim() === "" ? null : v), z.string().max(max).nullable());

export const tradeSchema = z.object({
  pair: z.string().trim().min(1, "Enter a trading pair").max(24),
  side: z.enum(["buy", "sell"]),
  status: z.enum(["open", "win", "loss", "breakeven"]),
  entry_price: optionalNumber,
  exit_price: optionalNumber,
  stop_loss: optionalNumber,
  take_profit: optionalNumber,
  risk_pct: optionalNumber.pipe(z.number().min(0).max(100).nullable()),
  reward_pct: optionalNumber,
  lot_size: optionalNumber.pipe(z.number().min(0).nullable()),
  pnl: z.preprocess((v) => (v === "" || v == null ? 0 : Number(v)), z.number().finite()),
  session: optionalText(40),
  broker: optionalText(60),
  account_type: optionalText(40),
  timeframe: optionalText(10),
  trade_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a valid date"),
  trade_time: z.preprocess((v) => (v === "" ? null : v), z.string().regex(/^\d{2}:\d{2}$/).nullable()),
  notes: z.string().max(5000).default(""),
  emotion_before: optionalText(40),
  emotion_after: optionalText(40),
  mistakes: z.string().max(2000).default(""),
  lessons: z.string().max(2000).default(""),
  confidence: optionalNumber.pipe(z.number().int().min(1).max(10).nullable()),
  rating: optionalNumber.pipe(z.number().int().min(1).max(5).nullable()),
  tags: z.array(z.string().trim().min(1).max(24)).max(10).default([]),
  is_favorite: z.boolean().default(false),
});

export type TradeInput = z.infer<typeof tradeSchema>;

export const goalSchema = z.object({
  period: z.enum(["daily", "weekly", "monthly", "yearly"]),
  target_pnl: z.coerce.number().min(0).max(10_000_000),
});

export const MAX_SCREENSHOT_BYTES = 5 * 1024 * 1024;
export const SCREENSHOT_TYPES = ["image/png", "image/jpeg", "image/webp"] as const;
