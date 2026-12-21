"use client";

import { useState } from "react";
import { format } from "date-fns";


type Trade = {
  trade_date: string;
  status: string;
  pnl: number;
  pair: string;
};


type Props = {
  days: Date[];
  trades: Trade[];
  emptyDays: number;
};



export default function CalendarGrid({
  days,
  trades,
  emptyDays,
}: Props) {


  const [selectedDate, setSelectedDate] =
    useState<string | null>(null);



  const tradeMap = trades.reduce(
    (acc: Record<string, Trade[]>, trade) => {

      if (!acc[trade.trade_date]) {
        acc[trade.trade_date] = [];
      }

      acc[trade.trade_date].push(trade);

      return acc;

    },
    {}
  );



  const selectedTrades =
    selectedDate
      ? tradeMap[selectedDate] ?? []
      : [];



  return (
    <>


      <div className="grid grid-cols-7 gap-3">


        {Array.from({
          length: emptyDays,
        }).map((_, index) => (

          <div key={index} />

        ))}




        {days.map((date) => {


          const dateKey =
            format(date, "yyyy-MM-dd");


          const day =
            format(date, "d");



          const dayTrades =
            tradeMap[dateKey];



          const status =
            dayTrades?.[0]?.status;



          return (

            <button
              key={dateKey}
              onClick={() =>
                setSelectedDate(dateKey)
              }
              className={`
              aspect-square
              rounded-xl
              border
              border-white/[0.08]
              flex
              items-center
              justify-center
              text-sm
              hover:border-gold
              transition


              ${
                status === "win"
                ? "bg-green-500/20 text-green-400"


                : status === "loss"
                ? "bg-red-500/20 text-red-400"


                : status === "breakeven"
                ? "bg-yellow-500/20 text-yellow-400"


                : "bg-white/[0.02] text-muted"
              }

              `}
            >

              {day}

            </button>

          );


        })}


      </div>



      {selectedDate && (

        <div className="
        mt-6
        rounded-2xl
        border
        border-white/[0.08]
        bg-[#111827]
        p-5
        ">


          <h3 className="text-lg font-semibold">
            {selectedDate}
          </h3>



          {selectedTrades.length === 0 ? (

            <p className="mt-3 text-muted">
              No trades on this day.
            </p>

          ) : (

            <div className="mt-4 space-y-3">


              {selectedTrades.map((trade,index)=>(

                <div
                  key={index}
                  className="
                  rounded-xl
                  border
                  border-white/[0.08]
                  p-4
                  "
                >

                  <div className="flex justify-between">

                    <span>
                      {trade.pair}
                    </span>


                    <span
                    className={
                      trade.status === "win"
                      ? "text-green-400"
                      :
                      trade.status === "loss"
                      ? "text-red-400"
                      :
                      "text-yellow-400"
                    }
                    >
                      {trade.status}
                    </span>

                  </div>



                  <p className="mt-2 text-sm text-muted">
                    PNL: ${trade.pnl}
                  </p>


                </div>

              ))}


            </div>

          )}


        </div>

      )}


    </>
  );
}
