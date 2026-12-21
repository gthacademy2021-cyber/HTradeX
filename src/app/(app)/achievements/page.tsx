export default function AchievementsPage() {
  const achievements = [
    {
      title: "First Entry",
      description: "Log your first trade",
      icon: "🎯",
      unlocked: true,
    },
    {
      title: "Building The Record",
      description: "Complete 10 journal entries",
      icon: "📒",
      unlocked: false,
    },
    {
      title: "Clean Run",
      description: "Win 5 trades in a row",
      icon: "🔥",
      unlocked: false,
    },
    {
      title: "Consistent Edge",
      description: "Maintain 50% win rate over 20 trades",
      icon: "📈",
      unlocked: false,
    },
    {
      title: "Asymmetric",
      description: "Reach profit factor 1.5 or higher",
      icon: "⚖️",
      unlocked: false,
    },
    {
      title: "Showing Up",
      description: "Trade on 30 different days",
      icon: "🏆",
      unlocked: false,
    },
  ];

  return (
    <main className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-text">
          Achievements
        </h1>

        <p className="mt-2 text-muted">
          Unlock milestones as your trading journey grows.
        </p>
      </div>


      {/* Achievement Cards */}
      <div className="grid gap-4 md:grid-cols-2">

        {achievements.map((item) => (

          <div
            key={item.title}
            className={`
              rounded-2xl
              border
              p-5
              transition
              hover:-translate-y-1
              ${
                item.unlocked
                ? "border-gold/40 bg-gold/10"
                : "border-white/[0.08] bg-[#111827]"
              }
            `}
          >

            <div className="flex items-center gap-4">

              <div
                className={`
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  text-2xl
                  ${
                    item.unlocked
                    ? "bg-gold/20"
                    : "bg-white/[0.05]"
                  }
                `}
              >
                {item.icon}
              </div>


              <div>
                <h2 className="font-medium text-lg">
                  {item.title}
                </h2>

                <p className="text-sm text-muted mt-1">
                  {item.description}
                </p>
              </div>

            </div>


            <div className="mt-4">

              {item.unlocked ? (
                <span className="text-sm text-gold">
                  ✓ Unlocked
                </span>
              ) : (
                <span className="text-sm text-muted">
                  🔒 Locked
                </span>
              )}

            </div>


          </div>

        ))}

      </div>

    </main>
  );
}
