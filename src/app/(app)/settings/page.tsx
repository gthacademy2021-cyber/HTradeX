export default function SettingsPage() {
  return (
    <main className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-text">
          Settings
        </h1>

        <p className="mt-2 text-muted">
          Manage your HTradeX account and preferences.
        </p>
      </div>


      {/* Profile */}
      <section className="rounded-2xl border border-white/[0.08] bg-[#111827] p-6">

        <h2 className="text-lg font-medium">
          Profile
        </h2>

        <div className="mt-4 space-y-3">

          <div className="flex justify-between rounded-xl bg-white/[0.03] p-4">
            <span className="text-muted">
              Name
            </span>

            <span>
              Harishan
            </span>
          </div>


          <div className="flex justify-between rounded-xl bg-white/[0.03] p-4">
            <span className="text-muted">
              Email
            </span>

            <span>
              Account email
            </span>
          </div>

        </div>

      </section>


      {/* Preferences */}
      <section className="rounded-2xl border border-white/[0.08] bg-[#111827] p-6">

        <h2 className="text-lg font-medium">
          Preferences
        </h2>


        <div className="mt-4 space-y-4">

          <label className="flex items-center justify-between">
            <div>
              <p>Achievement Sound</p>
              <p className="text-sm text-muted">
                Play sound when unlocking badges
              </p>
            </div>

            <input
              type="checkbox"
              className="h-5 w-5"
              defaultChecked
            />
          </label>


          <label className="flex items-center justify-between">
            <div>
              <p>Trade Notifications</p>
              <p className="text-sm text-muted">
                Get reminders for journal updates
              </p>
            </div>

            <input
              type="checkbox"
              className="h-5 w-5"
            />
          </label>

        </div>

      </section>


      {/* Danger Zone */}
      <section className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6">

        <h2 className="text-lg font-medium text-red-400">
          Danger Zone
        </h2>

        <p className="mt-2 text-sm text-muted">
          Account actions that cannot be undone.
        </p>


        <button
          className="
          mt-4
          rounded-xl
          border
          border-red-500/30
          px-4
          py-2
          text-sm
          text-red-400
          hover:bg-red-500/10
          "
        >
          Delete Account
        </button>

      </section>


    </main>
  );
}
