import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { MobileNav, Sidebar } from "@/components/app/sidebar";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  return (
    <div className="flex min-h-dvh">
      <Sidebar />
      <main className="min-w-0 flex-1 pb-28 lg:pb-0">
        <div className="mx-auto w-full max-w-[1200px] px-5 py-8 sm:px-8 lg:py-12">{children}</div>
      </main>
      <MobileNav />
    </div>
  );
}
