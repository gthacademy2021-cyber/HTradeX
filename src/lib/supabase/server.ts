import "server-only";
import { cookies } from "next/headers";
import { createServerClient, type CookieOptions } from "@supabase/ssr";

export const REMEMBER_COOKIE = "htx_remember";

type ClientOptions = { remember?: boolean };

/**
 * Server Supabase client. When the user chose "Remember me" the auth cookies
 * persist; otherwise they are session cookies that clear when the browser closes.
 */
export async function createClient(options: ClientOptions = {}) {
  const cookieStore = await cookies();
  const remember =
    options.remember ?? cookieStore.get(REMEMBER_COOKIE)?.value === "1";

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll(): { name: string; value: string }[] {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
          try {
            cookiesToSet.forEach(({ name, value, options: opts }) => {
              const cookieOptions: CookieOptions = remember
                ? opts
                : { ...opts, maxAge: undefined, expires: undefined };
              cookieStore.set(name, value, cookieOptions);
            });
          } catch {
            // Called from a Server Component; middleware refreshes the session.
          }
        },
      },
    },
  );
}
