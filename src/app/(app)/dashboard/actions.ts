"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { goalSchema } from "@/lib/validation";

export async function setGoal(formData: FormData) {
  const parsed = goalSchema.safeParse({
    period: formData.get("period"),
    target_pnl: formData.get("target_pnl"),
  });
  if (!parsed.success) return { ok: false as const, error: parsed.error.issues[0].message };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false as const, error: "Log in to set goals." };

  const { error } = await supabase
    .from("goals")
    .upsert(
      { user_id: user.id, period: parsed.data.period, target_pnl: parsed.data.target_pnl },
      { onConflict: "user_id,period" },
    );
  if (error) return { ok: false as const, error: "Could not save the goal. Try again." };

  revalidatePath("/dashboard");
  return { ok: true as const };
}
