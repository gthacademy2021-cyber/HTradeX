import { Logo } from "@/components/ui/logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-5 py-12">
      <div className="pointer-events-none absolute -top-40 left-1/2 size-[560px] -translate-x-1/2 rounded-full bg-gold/[0.07] blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-48 right-[-120px] size-[420px] rounded-full bg-accent/[0.08] blur-3xl" aria-hidden />
      <Logo className="relative mb-10" />
      <div className="relative w-full max-w-[420px]">{children}</div>
    </div>
  );
}
