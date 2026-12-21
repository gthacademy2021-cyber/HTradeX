"use client";

import { useState } from "react";
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  addMonths,
  format,
} from "date-fns";

import CalendarGrid from "./calendar-grid";


export default function CalendarClient({
  trades,
}: {
  trades: any[];
}) {


  const [month, setMonth] = useState(
    new Date()
  );


  const days = eachDayOfInterval({
    start: startOfMonth(month),
    end: endOfMonth(month),
  });


  const emptyDays =
    getDay(startOfMonth(month)) === 0
      ? 6
      : getDay(startOfMonth(month)) - 1;



  return (
  <>

    <div className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#111827] p-5">

      <button
        onClick={() =>
          setMonth(addMonths(month,-1))
        }
        className="text-muted"
      >
        ←
      </button>

      <h2 className="text-xl font-medium">
        {format(month,"MMMM yyyy")}
      </h2>

      <button
        onClick={() =>
          setMonth(addMonths(month,1))
        }
        className="text-muted"
      >
        →
      </button>
    </div>

    <div className="mb-4 grid grid-cols-7 gap-3 text-center text-sm text-muted">

<span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
</div>

  <CalendarGrid
        days={days}
        trades={trades}
        emptyDays={emptyDays}
      />


    </>
  );
}
