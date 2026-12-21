import { createClient } from "@/lib/supabase/server";
import { computeStats, bucketByPeriod} from "@/lib/stats";
import type { Trade } from "@/types/trade";
import PerformanceChart from "@/components/analytics/performance-chart";
export default async function AnalyticsPage() {
  const supabase = await createClient();


const {
  data:{user}
} = await supabase.auth.getUser();



const {data:tradeRows} = await supabase
.from("trades")
.select(`
id,
pair,
status,
pnl,
trade_date,
created_at,
entry_price,
stop_loss,
take_profit
`)
.eq("user_id",user?.id);

const trades = (tradeRows ?? []) as Trade[];
const stats = computeStats(trades);
const chartData = bucketByPeriod(
  trades,
  "monthly",
  new Date().toISOString().slice(0,10)
);
console.log("TRADES:", trades);
console.log("STATS:", stats);
const cards = [
{
 title:"Win Rate",
 value:`${stats.winRate.toFixed(1)}%`,
 description:"Based on closed trades"
},

{
 title:"Profit Factor",
 value:
 stats.profitFactor
 ? stats.profitFactor.toFixed(2)
 : "—",
 description:"Gross profit / gross loss"
},

{
 title:"Average R:R",
 value:
 stats.riskReward
 ? `1:${stats.riskReward.toFixed(2)}`
 : "—",
 description:"Risk reward ratio"
},

{
 title:"Best Trade",
 value:
 stats.bestTrade
 ? `$${stats.bestTrade}`
 : "$0.00",
 description:"Highest profit"
}

];

  return (
    <main className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-text">
          Analytics
        </h1>

        <p className="mt-2 text-muted">
          Analyze your trading performance and improve your edge.
        </p>
      </div>


      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">

{cards.map((item) => (
            <div
            key={item.title}
            className="
            rounded-2xl
            border
            border-white/[0.08]
            bg-[#111827]
            p-5
            "
          >

            <p className="text-sm text-muted">
              {item.title}
            </p>

            <h2 className="mt-3 text-3xl font-semibold text-gold">
              {item.value}
            </h2>

            <p className="mt-2 text-xs text-muted">
              {item.description}
            </p>

          </div>
        ))}

      </div>


      {/* Performance Chart */}
      <section
        className="
        rounded-2xl
        border
        border-white/[0.08]
        bg-[#111827]
        p-6
        "
      >

        <h2 className="text-lg font-medium">
          Performance
        </h2>

       <PerformanceChart data={chartData}/>

      </section>


      {/* Trading Psychology */}
      <section
        className="
        rounded-2xl
        border
        border-white/[0.08]
        bg-[#111827]
        p-6
        "
      >

        <h2 className="text-lg font-medium">
          Trading Psychology
        </h2>


        <div className="mt-4 grid gap-3 md:grid-cols-3">

          <div className="rounded-xl bg-white/[0.03] p-4">
            <p className="text-sm text-muted">
              Most Common Emotion
            </p>
            <p className="mt-2 text-lg">
              Calm
            </p>
          </div>


          <div className="rounded-xl bg-white/[0.03] p-4">
            <p className="text-sm text-muted">
              Common Mistake
            </p>
            <p className="mt-2 text-lg">
              No data
            </p>
          </div>


          <div className="rounded-xl bg-white/[0.03] p-4">
            <p className="text-sm text-muted">
              Discipline Score
            </p>
            <p className="mt-2 text-lg text-gold">
              0/100
            </p>
          </div>

        </div>

      </section>


    </main>
  );
}
