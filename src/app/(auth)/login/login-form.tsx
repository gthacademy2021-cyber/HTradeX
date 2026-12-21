"use client";

import Link from "next/link";
import { useActionState } from "react";
import { FieldError, Input, Label } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { GoogleButton } from "@/components/auth/google-button";
import { login, type AuthState } from "../actions";

export function LoginForm({ next, notice }: { next: string; notice?: string | null }) {
  const [state, action] = useActionState<AuthState, FormData>(login, null);

  return (
    <div className="rounded-[var(--radius-panel)] border border-white/[0.06] bg-card/80 p-7 shadow-soft backdrop-blur-xl sm:p-8">
      <h1 className="text-[26px] font-semibold tracking-tight">Log in</h1>
      <p className="mt-1.5 text-sm text-muted">Pick up where your journal left off.</p>

      <div className="mt-7 flex flex-col gap-5">
        <GoogleButton />
        <div className="flex items-center gap-3 text-xs text-muted">
          <span className="h-px flex-1 bg-white/[0.06]" /> or <span className="h-px flex-1 bg-white/[0.06]" />
        </div>

        <form action={action} className="flex flex-col gap-5">
          <input type="hidden" name="next" value={next} />
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
          </div>
          <div>
            <div className="mb-1.5 flex items-baseline justify-between">
              <Label htmlFor="password">Password</Label>
              <Link href="/forgot-password" className="text-xs text-muted transition-colors hover:text-gold-soft">Forgot password?</Link>
            </div>
            <Input id="password" name="password" type="password" autoComplete="current-password" required />
          </div>
          <label className="flex cursor-pointer items-center gap-2.5 text-sm text-muted">
            <input type="checkbox" name="remember" defaultChecked className="size-4 accent-[#d4af37]" />
            Remember me on this device
          </label>

          {notice ? <FieldError message={notice} /> : null}
          <FieldError message={state?.error} />
          <SubmitButton variant="gold" size="lg" className="w-full">Log in</SubmitButton>
        </form>
      </div>

      <p className="mt-7 text-center text-sm text-muted">
        New to HTradeX?{" "}
        <Link href="/signup" className="text-gold-soft transition-colors hover:text-gold">Create an account</Link>
      </p>
    </div>
  );
}
