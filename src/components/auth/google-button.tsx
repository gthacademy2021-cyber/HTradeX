import { signInWithGoogle } from "@/app/(auth)/actions";

export function GoogleButton() {
  return (
    <form action={signInWithGoogle}>
      <button
        type="submit"
        className="flex h-11 w-full items-center justify-center gap-3 rounded-[14px] border border-white/[0.08] bg-white/[0.02] text-[14px] text-text transition-colors hover:border-white/20 hover:bg-white/[0.04]"
      >
        <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden>
          <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.6 3.9-5.5 3.9-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12S6.8 21.5 12 21.5c5.5 0 9.2-3.9 9.2-9.3 0-.6-.1-1.1-.2-1.5H12z" />
        </svg>
        Continue with Google
      </button>
    </form>
  );
}
