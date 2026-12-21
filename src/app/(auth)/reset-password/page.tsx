"use client";

import { useActionState } from "react";
import { FieldError, Input, Label } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { updatePassword, type AuthState } from "../actions";

export default function ResetPasswordPage() {
  const [state, action] = useActionState<AuthState, FormData>(updatePassword, null);

  return (
    <div className="rounded-[var(--radius-panel)] border border-white/[0.06] bg-card/80 p-7 shadow-soft backdrop-blur-xl sm:p-8">
      <h1 className="text-[26px] font-semibold tracking-tight">Choose a new password</h1>
      <p className="mt-1.5 text-sm text-muted">Use at least 8 characters.</p>
      <form action={action} className="mt-7 flex flex-col gap-5">
        <div>
          <Label htmlFor="password">New password</Label>
          <Input id="password" name="password" type="password" autoComplete="new-password" required minLength={8} />
        </div>
        <FieldError message={state?.error} />
        <SubmitButton variant="gold" size="lg" className="w-full">Update password</SubmitButton>
      </form>
    </div>
  );
}
