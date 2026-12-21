"use client";

import Link from "next/link";
import { useActionState } from "react";
import { FieldError, Input, Label } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { GoogleButton } from "@/components/auth/google-button";
import { signup, type AuthState } from "../actions";

export default function SignupPage() {
  const [state, action] = useActionState<AuthState, FormData>(signup, null);

  return (
    <div className="rounded-[var(--radius-panel)] border border-white/[0.06] bg-card/80 p-7 shadow-soft backdrop-blur-xl sm:p-8">
      <h1 className="text-[26px] font-semibold tracking-tight">Create your account</h1>
      <p className="mt-1.5 text-sm text-muted">Start journaling in under a minute.</p>

      {state?.message ? (
        <p role="status" className="mt-7 rounded-[14px] border border-success/25 bg-success/10 px-4 py-3 text-sm text-success">
          {state.message}
        </p>
      ) : (
        <div className="mt-7 flex flex-col gap-5">
          <GoogleButton />
          <div className="flex items-center gap-3 text-xs text-muted">
            <span className="h-px flex-1 bg-white/[0.06]" /> or <span className="h-px flex-1 bg-white/[0.06]" />
          </div>
          <form action={action} className="flex flex-col gap-5">
            <div>
              <Label htmlFor="name" hint="Optional">Display name</Label>
              <Input id="name" name="name" autoComplete="name" maxLength={60} />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
            </div>
            <div>
              <Label htmlFor="password" hint="At least 8 characters">Password</Label>
              <Input id="password" name="password" type="password" autoComplete="new-password" required minLength={8} />
            </div>
            <FieldError message={state?.error} />
            <SubmitButton variant="gold" size="lg" className="w-full">Create account</SubmitButton>
          </form>
        </div>
      )}

      <p className="mt-7 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link href="/login" className="text-gold-soft transition-colors hover:text-gold">Log in</Link>
      </p>
    </div>
  );
}
