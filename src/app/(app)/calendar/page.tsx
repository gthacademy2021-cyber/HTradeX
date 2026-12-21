import { createClient } from "@/lib/supabase/server";
import CalendarClient from "@/components/calendar/calendar-client";
export default async function CalendarPage() {

  const supabase = await createClient();


  const {
    data: { user },
  } = await supabase.auth.getUser();



  const { data: trades } = await supabase
    .from("trades")
    .select("trade_date,status,pnl,pair")
    .eq("user_id", user?.id)
    .order("trade_date", {
      ascending: true,
    });

  return (
    <main className="space-y-6">


      {/* Header */}

      <div>
        <h1 className="text-3xl font-semibold text-text">
          Trading Calendar
        </h1>

        <p className="mt-2 text-muted">
          Review your trading performance day by day.
        </p>
      </div>

<CalendarClient
  trades={trades ?? []}
/>

      {/* Legend */}

      <div className="flex gap-5 text-sm">


        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-green-400" />
          Win
        </div>



        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-400" />
          Loss
        </div>



        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-yellow-400" />
          Breakeven
        </div>


      </div>


    </main>
  );
}