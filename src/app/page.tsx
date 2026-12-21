import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/ui/logo";

export const metadata: Metadata = {
  title: "HTradeX · Trading journal",
  description: "Log every trade, read your own win rate and streaks, and track progress toward your goals.",
};

const features = [
  {
    title: "Every trade, in one place",
    body: "Entries, stops, targets, screenshots and the reasoning behind each decision, stored privately to your account.",
  },
  {
    title: "Numbers that explain you",
    body: "Win rate, profit factor, streaks and risk to reward, calculated from your own history rather than market data.",
  },
  {
    title: "Progress you can see",
    body: "Weekly, monthly and yearly charts plus daily, weekly, monthly and yearly targets that update as you trade.",
  },
];

export default function LandingPage() {
  return (
    <div className="relative min-h-dvh overflow-hidden">
      <div className="pointer-events-none absolute -left-32 top-24 size-[460px] rounded-full bg-gold/[0.08] blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-40 top-[30%] size-[520px] rounded-full bg-accent/[0.08] blur-3xl" aria-hidden />

      <header className="relative mx-auto flex max-w-[1180px] items-center justify-between px-6 py-6">
        <Logo />
        <nav aria-label="Account" className="flex items-center gap-2">
          <Link href="/login" className="h-9 rounded-[12px] px-4 text-sm leading-9 text-muted transition-colors hover:text-text">
            Log in
          </Link>
          <Link href="/signup" className="h-9 rounded-[12px] border border-gold/25 bg-gold/10 px-4 text-sm leading-9 text-gold-soft transition-colors hover:bg-gold/15">
            Get started
          </Link>
        </nav>
      </header>

      <main className="relative mx-auto max-w-[1180px] px-6">
        <section className="grid items-center gap-14 pb-24 pt-14 lg:grid-cols-[1fr_1.05fr] lg:pt-20">
          <div>
            <h1 className="text-[44px] font-semibold leading-[1.05] tracking-tight sm:text-[56px]">
              Know what your trades are telling you.
            </h1>
            <p className="mt-6 max-w-[520px] text-[17px] leading-relaxed text-muted">
              HTradeX turns each logged trade into a clear record of your win rate, streaks and progress toward your goals. Your numbers stay yours.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/signup" className="gold-glow inline-flex h-12 items-center justify-center rounded-[16px] border border-gold/30 bg-gradient-to-b from-[#e3c25a] to-[#c9a232] px-7 text-[15px] font-semibold text-[#0b0f19] shadow-[0_8px_30px_-10px_rgba(212,175,55,0.7)]">
                Start your journal
              </Link>
              <Link href="/login" className="inline-flex h-12 items-center justify-center gap-1.5 rounded-[16px] border border-white/[0.08] px-6 text-[15px] text-text transition-colors hover:border-white/20">
                I already have an account <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[var(--radius-panel)] border border-white/[0.07] bg-card/90 p-6 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <p className="text-[13px] text-muted">Net profit</p>
                <span className="rounded-full border border-success/25 bg-success/10 px-2.5 py-0.5 text-xs text-success">Sample data</span>
              </div>
              <p className="mt-2 text-[40px] font-semibold tracking-tight text-text num">+$4,812.50</p>
              <div className="mt-6 flex h-32 items-end gap-2" aria-hidden>
                {[32, 58, 40, 70, 22, 64, 84, 48, 76, 36, 92, 60].map((h, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t-[8px] ${i === 4 || i === 9 ? "bg-gradient-to-t from-danger/30 to-danger/80" : "bg-gradient-to-t from-success/30 to-success/80"}`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/[0.06] pt-5">
                <div>
                  <p className="text-xs text-muted">Win rate</p>
                  <p className="mt-1 text-lg num">61.5%</p>
                </div>
                <div>
                  <p className="text-xs text-muted">Profit factor</p>
                  <p className="mt-1 text-lg num text-gold-soft">1.84</p>
                </div>
                <div>
                  <p className="text-xs text-muted">Streak</p>
                  <p className="mt-1 text-lg num">+4</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="features" className="pb-28">
          <h2 id="features" className="sr-only">What HTradeX does</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {features.map((f) => (
              <article key={f.title} className="gold-glow rounded-[var(--radius-card)] border border-white/[0.06] bg-card p-7 shadow-soft">
                <h3 className="text-[19px] font-semibold tracking-tight">{f.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{f.body}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="relative border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-[1180px] flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted sm:flex-row">
          <div className="flex items-center gap-2.5">
            <Image src="/brand/h-mark.png" alt="" width={720} height={410} className="h-5 w-auto" />
            <span>HTradeX</span>
          </div>
          <p>Trading involves risk. HTradeX records your results and does not give trading advice.</p>
        </div>
      </footer>
    </div>
  );
}
