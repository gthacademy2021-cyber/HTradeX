import type { Metadata } from "next";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Log in" };

const notices: Record<string, string> = {
  link: "That link has expired or was already used. Request a new one.",
  google: "Google sign-in is not available right now. Try email instead.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const sp = await searchParams;
  const next = sp.next && sp.next.startsWith("/") && !sp.next.startsWith("//") ? sp.next : "/dashboard";
  return <LoginForm next={next} notice={sp.error ? notices[sp.error] ?? null : null} />;
}
