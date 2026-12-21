"use client";

import Link from "next/link";
import { useActionState } from "react";
import { FieldError, Input, Label } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { requestPasswordReset, type AuthState } from "../actions";

export default function ForgotPasswordPage() {
  const [state, action] = useActionState<AuthState, FormData>(requestPasswordReset, null);

  return (
    <div className="rounded-[var(--radius-panel)] border border-white/[0.06] bg-card/80 p-7 shadow-soft backdrop-blur-xl sm:p-8">
      <h1 className="text-[26px] font-semibold tracking-tight">Reset your password</h1>
      <p className="mt-1.5 text-sm text-muted">We will email you a link to choose a new password.</p>

      {state?.message ? (
        <p role="status" className="mt-7 rounded-[14px] border border-success/25 bg-success/10 px-4 py-3 text-sm text-success">
          {state.message}
        </p>
      ) : (
        <form action={action} className="mt-7 flex flex-col gap-5">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
          </div>
          <FieldError message={state?.error} />
          <SubmitButton variant="gold" size="lg" className="w-full">Send reset link</SubmitButton>
        </form>
      )}

      <p className="mt-7 text-center text-sm text-muted">
        <Link href="/login" className="text-gold-soft transition-colors hover:text-gold">Back to log in</Link>
      </p>
    </div>
  );
}
