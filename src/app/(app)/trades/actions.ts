"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  MAX_SCREENSHOT_BYTES,
  SCREENSHOT_TYPES,
  tradeSchema,
  type TradeInput,
} from "@/lib/validation";

export type ActionResult = { ok: true } | { ok: false; error: string };

function readTradeForm(formData: FormData) {
  const tags = String(formData.get("tags") ?? "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const raw = {
    pair: formData.get("pair"),
    side: formData.get("side"),
    status: formData.get("status"),
    entry_price: formData.get("entry_price"),
    exit_price: formData.get("exit_price"),
    stop_loss: formData.get("stop_loss"),
    take_profit: formData.get("take_profit"),
    risk_pct: formData.get("risk_pct"),
    reward_pct: formData.get("reward_pct"),
    lot_size: formData.get("lot_size"),
    pnl: formData.get("pnl"),
    session: formData.get("session"),
    broker: formData.get("broker"),
    account_type: formData.get("account_type"),
    timeframe: formData.get("timeframe"),
    trade_date: formData.get("trade_date"),
    trade_time: formData.get("trade_time"),
    notes: formData.get("notes") ?? "",
    emotion_before: formData.get("emotion_before"),
    emotion_after: formData.get("emotion_after"),
    mistakes: formData.get("mistakes") ?? "",
    lessons: formData.get("lessons") ?? "",
    confidence: formData.get("confidence"),
    rating: formData.get("rating"),
    tags,
    is_favorite: formData.get("is_favorite") === "on",
  };

  return tradeSchema.safeParse(raw);
}

async function uploadScreenshot(
  supabase: Awaited<ReturnType<typeof createClient>>,
  userId: string,
  file: FormDataEntryValue | null,
): Promise<{ path: string | null; error?: string }> {
  if (!(file instanceof File) || file.size === 0) return { path: null };
  if (!SCREENSHOT_TYPES.includes(file.type as (typeof SCREENSHOT_TYPES)[number])) {
    return { path: null, error: "Screenshots must be PNG, JPG or WebP." };
  }
  if (file.size > MAX_SCREENSHOT_BYTES) {
    return { path: null, error: "Screenshots must be 5 MB or smaller." };
  }
  const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  // Folder name is the user id, which the storage policy checks.
  const path = `${userId}/${randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("screenshots").upload(path, file, {
    contentType: file.type,
    upsert: false,
  });
  if (error) return { path: null, error: "Screenshot upload failed. Try again." };
  return { path };
}

function toRow(input: TradeInput, screenshotPath: string | null) {
  return {
    ...input,
    entry_price: input.entry_price,
    screenshot_path: screenshotPath,
  };
}

export async function createTrade(_prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const parsed = readTradeForm(formData);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Check the form fields." };
  }

  const shot = await uploadScreenshot(supabase, user.id, formData.get("screenshot"));
  if (shot.error) return { ok: false, error: shot.error };

  const { error } = await supabase
  .from("trades")
  .insert({ ...toRow(parsed.data, shot.path), user_id: user.id });

if (error) {
  console.error("Trade insert error:", error);
  return {
    ok: false,
    error: `${error.message}`,
  };
}
  revalidatePath("/dashboard");
  revalidatePath("/trades");
  redirect("/trades");
}

export async function updateTrade(id: string, _prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const parsed = readTradeForm(formData);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Check the form fields." };
  }

  const { data: existing } = await supabase
    .from("trades")
    .select("screenshot_path")
    .eq("id", id)
    .single();

  const shot = await uploadScreenshot(supabase, user.id, formData.get("screenshot"));
  if (shot.error) return { ok: false, error: shot.error };

  const keepPath = formData.get("remove_screenshot") === "on" ? null : existing?.screenshot_path ?? null;
  const screenshotPath = shot.path ?? keepPath;

  if (shot.path && existing?.screenshot_path) {
    await supabase.storage.from("screenshots").remove([existing.screenshot_path]);
  } else if (!shot.path && existing?.screenshot_path && !keepPath) {
    await supabase.storage.from("screenshots").remove([existing.screenshot_path]);
  }

  const { error } = await supabase
    .from("trades")
    .update(toRow(parsed.data, screenshotPath))
    .eq("id", id);
  if (error) return { ok: false, error: "Could not update the trade. Try again." };

  revalidatePath("/dashboard");
  revalidatePath("/trades");
  redirect("/trades");
}

export async function deleteTrade(id: string) {
  const supabase = await createClient();
  const { data: existing } = await supabase
    .from("trades")
    .select("screenshot_path")
    .eq("id", id)
    .single();

  if (existing?.screenshot_path) {
    await supabase.storage.from("screenshots").remove([existing.screenshot_path]);
  }
  await supabase.from("trades").delete().eq("id", id);

  revalidatePath("/dashboard");
  revalidatePath("/trades");
}

export async function toggleFavorite(id: string, next: boolean) {
  const supabase = await createClient();
  await supabase.from("trades").update({ is_favorite: next }).eq("id", id);
  revalidatePath("/trades");
}

export async function duplicateTrade(id: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: source } = await supabase.from("trades").select("*").eq("id", id).single();
  if (!source) return;

  const {
    id: _id,
    user_id: _user,
    created_at: _c,
    updated_at: _u,
    ...rest
  } = source;
  await supabase.from("trades").insert({
    ...rest,
    user_id: user.id,
    status: "open",
    pnl: 0,
    screenshot_path: null,
    trade_date: new Date().toISOString().slice(0, 10),
  });

  revalidatePath("/trades");
  revalidatePath("/dashboard");
}
