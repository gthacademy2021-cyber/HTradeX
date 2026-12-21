import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Gold "H" icon cut from the brand artwork. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/h-mark.png"
      alt=""
      width={720}
      height={410}
      className={cn("h-12 w-auto shrink-0", className)}
      priority
    />
  );
}

export function Logo({ className, href = "/" }: { className?: string; href?: string }) {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-2.5", className)} aria-label="HTradeX home">
      <LogoMark />
      <span className="font-heading text-2xl font-semibold tracking-tight text-text">HTradeX</span>
    </Link>
  );
}
