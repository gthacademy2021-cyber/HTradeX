"use client";
import { useState } from "react";
import { setGoal } from "@/app/(app)/dashboard/actions";
const goals = [
  {
    period: "daily",
    title: "Today's Goal",
  },
  {
    period: "weekly",
    title: "Weekly Goal",
  },
  {
    period: "monthly",
    title: "Monthly Goal",
  },
  {
    period: "yearly",
    title: "Yearly Goal",
  },
];

export default function GoalsPage() {
  const [values, setValues] = useState({
    daily: "",
    weekly: "",
    monthly: "",
    yearly: "",
  });


  function handleChange(
    period: string,
    value: string
  ) {
    setValues((prev) => ({
      ...prev,
      [period]: value,
    }));
  }

  async function saveGoal(period: string) {
  const formData = new FormData();
  formData.append("period", period);
  formData.append(
    "target_pnl",
    values[period as keyof typeof values]
  );
  await setGoal(formData);
  alert("Goal saved!");
}
  return (
    <main className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-text">
          Goals
        </h1>
        <p className="mt-2 text-muted">
          Set your trading targets and track progress.
        </p>
      </div>

      {/* Goal Cards */}
      <div className="grid gap-5 md:grid-cols-2">

        {goals.map((goal) => (

          <div
            key={goal.period}
            className="
            rounded-2xl
            border
            border-white/[0.08]
            bg-[#111827]
            p-6
            "
          >
            <h2 className="text-xl font-medium">
              {goal.title}
            </h2>
            <p className="mt-2 text-sm text-muted">
              Target P&L
            </p>
            <input
              type="number"
              placeholder="Enter amount"
              value={
                values[
                  goal.period as keyof typeof values
                ]
              }
              onChange={(e) =>
                handleChange(
                  goal.period,
                  e.target.value
                )
              }
              className="
              mt-3
              h-11
              w-full
              rounded-xl
              border
              border-white/[0.08]
              bg-white/[0.03]
              px-4
              text-text
              outline-none
              focus:border-gold
              "
            />


            <button
              onClick={() =>
                saveGoal(goal.period)
              }
              className="
              mt-4
              rounded-xl
              bg-gold/10
              border
              border-gold/30
              px-5
              py-2
              text-gold
              hover:bg-gold/20
              "
            >
              Save Target
            </button>


          </div>

        ))}

      </div>


    </main>
  );
}
