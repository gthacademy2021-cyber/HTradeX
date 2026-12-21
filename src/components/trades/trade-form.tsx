"use client";

import Link from "next/link";
import { useActionState } from "react";
import { FieldError, Input, Label, NumberInput, Select, Textarea } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import type { ActionResult } from "@/app/(app)/trades/actions";
import type { Trade } from "@/types/trade";
import { ScreenshotField } from "@/components/trades/screenshot-field";

type Props = {
  mode: "create" | "edit";
  trade?: Trade;
  screenshotUrl?: string | null;
  action: (prev: ActionResult | null, formData: FormData) => Promise<ActionResult>;
};

const emotions = ["Calm", "Confident", "Anxious", "Greedy", "Fearful", "Bored", "Frustrated", "Euphoric"];

export function TradeForm({ mode, trade, screenshotUrl, action }: Props) {
  const [state, formAction] = useActionState(action, null);

  return (
    <form action={formAction} className="grid gap-8 xl:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-8">
        <Section title="Setup" description="The basics of the trade.">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Pair" htmlFor="pair">
              <Input id="pair" name="pair" required maxLength={24} placeholder="NQ, EURUSD, XAUUSD" defaultValue={trade?.pair} />
            </Field>
            <Field label="Side" htmlFor="side">
              <Select id="side" name="side" defaultValue={trade?.side ?? "buy"}>
                <option value="buy">Buy</option>
                <option value="sell">Sell</option>
              </Select>
            </Field>
            <Field label="Date" htmlFor="trade_date">
              <Input id="trade_date" name="trade_date" type="date" required defaultValue={trade?.trade_date ?? new Date().toISOString().slice(0, 10)} />
            </Field>
            <Field label="Time" htmlFor="trade_time" hint="Optional">
              <Input id="trade_time" name="trade_time" type="time" defaultValue={trade?.trade_time?.slice(0, 5) ?? ""} />
            </Field>
            <Field label="Session" htmlFor="session" hint="Optional">
              <Select id="session" name="session" defaultValue={trade?.session ?? ""}>
                <option value="">Not set</option>
                <option>London</option>
                <option>New York</option>
                <option>Asia</option>
                <option>Overlap</option>
              </Select>
            </Field>
            <Field label="Timeframe" htmlFor="timeframe" hint="Optional">
              <Input id="timeframe" name="timeframe" placeholder="5m, 1h, D1" defaultValue={trade?.timeframe ?? ""} />
            </Field>
            <Field label="Broker" htmlFor="broker" hint="Optional">
              <Input id="broker" name="broker" defaultValue={trade?.broker ?? ""} />
            </Field>
            <Field label="Account type" htmlFor="account_type" hint="Optional">
              <Input id="account_type" name="account_type" placeholder="Live, prop, demo" defaultValue={trade?.account_type ?? ""} />
            </Field>
          </div>
        </Section>

        <Section title="Prices and size" description="Numbers in, metrics out. Risk and reward feed your dashboard.">
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Entry" htmlFor="entry_price">
              <NumberInput id="entry_price" name="entry_price" step="any" defaultValue={trade?.entry_price ?? ""} />
            </Field>
            <Field label="Stop loss" htmlFor="stop_loss">
              <NumberInput id="stop_loss" name="stop_loss" step="any" defaultValue={trade?.stop_loss ?? ""} />
            </Field>
            <Field label="Take profit" htmlFor="take_profit">
              <NumberInput id="take_profit" name="take_profit" step="any" defaultValue={trade?.take_profit ?? ""} />
            </Field>
            <Field label="Exit" htmlFor="exit_price" hint="Optional">
              <NumberInput id="exit_price" name="exit_price" step="any" defaultValue={trade?.exit_price ?? ""} />
            </Field>
            <Field label="Lot size" htmlFor="lot_size" hint="Optional">
              <NumberInput id="lot_size" name="lot_size" step="any" min={0} defaultValue={trade?.lot_size ?? ""} />
            </Field>
            <Field label="Risk %" htmlFor="risk_pct" hint="Of account">
              <NumberInput id="risk_pct" name="risk_pct" step="any" min={0} max={100} defaultValue={trade?.risk_pct ?? ""} />
            </Field>
            <Field label="Reward %" htmlFor="reward_pct" hint="Optional">
              <NumberInput id="reward_pct" name="reward_pct" step="any" defaultValue={trade?.reward_pct ?? ""} />
            </Field>
            <Field label="Result status" htmlFor="status">
              <Select id="status" name="status" defaultValue={trade?.status ?? "open"}>
                <option value="open">Open</option>
                <option value="win">Win</option>
                <option value="loss">Loss</option>
                <option value="breakeven">Breakeven</option>
              </Select>
            </Field>
            <Field label="Profit or loss" htmlFor="pnl" hint="Account currency">
              <NumberInput id="pnl" name="pnl" step="any" defaultValue={trade?.pnl ?? 0} />
            </Field>
          </div>
        </Section>

        <Section title="Reflection" description="What you were feeling and what you learned. This is where the edge comes from.">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Emotion before" htmlFor="emotion_before">
              <Select id="emotion_before" name="emotion_before" defaultValue={trade?.emotion_before ?? ""}>
                <option value="">Not set</option>
                {emotions.map((e) => <option key={`b-${e}`}>{e}</option>)}
              </Select>
            </Field>
            <Field label="Emotion after" htmlFor="emotion_after">
              <Select id="emotion_after" name="emotion_after" defaultValue={trade?.emotion_after ?? ""}>
                <option value="">Not set</option>
                {emotions.map((e) => <option key={`a-${e}`}>{e}</option>)}
              </Select>
            </Field>
            <Field label="Confidence" htmlFor="confidence" hint="1 to 10">
              <NumberInput id="confidence" name="confidence" min={1} max={10} step={1} defaultValue={trade?.confidence ?? ""} />
            </Field>
            <Field label="Trade rating" htmlFor="rating" hint="1 to 5">
              <NumberInput id="rating" name="rating" min={1} max={5} step={1} defaultValue={trade?.rating ?? ""} />
            </Field>
            <Field label="Tags" htmlFor="tags" hint="Comma separated" className="sm:col-span-2">
              <Input id="tags" name="tags" placeholder="breakout, news, trend" defaultValue={trade?.tags?.join(", ") ?? ""} />
            </Field>
            <Field label="Notes" htmlFor="notes" className="sm:col-span-2">
              <Textarea id="notes" name="notes" defaultValue={trade?.notes ?? ""} placeholder="Setup, context, what you saw" />
            </Field>
            <Field label="Mistakes" htmlFor="mistakes">
              <Textarea id="mistakes" name="mistakes" defaultValue={trade?.mistakes ?? ""} />
            </Field>
            <Field label="Lessons learned" htmlFor="lessons">
              <Textarea id="lessons" name="lessons" defaultValue={trade?.lessons ?? ""} />
            </Field>
          </div>
        </Section>
      </div>

      <aside className="flex flex-col gap-6 xl:sticky xl:top-8 xl:self-start">
        <div className="rounded-[var(--radius-panel)] border border-white/[0.06] bg-card p-5 shadow-soft">
          <p className="text-[13px] text-muted">Screenshot</p>
          <div className="mt-3">
            <ScreenshotField existingUrl={screenshotUrl} />
          </div>
        </div>

        <div className="rounded-[var(--radius-panel)] border border-white/[0.06] bg-card p-5 shadow-soft">
          <label className="flex cursor-pointer items-center justify-between gap-3">
            <span className="text-[14px] text-text">Mark as favorite</span>
            <input type="checkbox" name="is_favorite" defaultChecked={trade?.is_favorite} className="size-4 accent-[#d4af37]" />
          </label>
          <div className="mt-6">
            <FieldError message={state && !state.ok ? state.error : null} />
          </div>
          <div className="mt-5 flex flex-col gap-2.5">
            <SubmitButton variant="gold" size="lg" className="w-full">
              {mode === "create" ? "Save trade" : "Save changes"}
            </SubmitButton>
            <Link href="/trades" className="inline-flex h-10 items-center justify-center rounded-[14px] text-sm text-muted transition-colors hover:text-text">
              Cancel
            </Link>
          </div>
        </div>
      </aside>
    </form>
  );
}

function Section({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[var(--radius-panel)] border border-white/[0.06] bg-card/80 p-6 shadow-soft sm:p-7">
      <header className="mb-6">
        <h2 className="text-[17px] font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-muted">{description}</p>
      </header>
      {children}
    </section>
  );
}

function Field({ label, htmlFor, hint, children, className }: { label: string; htmlFor: string; hint?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <Label htmlFor={htmlFor} hint={hint}>{label}</Label>
      {children}
    </div>
  );
}
