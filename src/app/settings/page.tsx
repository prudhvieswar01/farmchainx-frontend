import Sidebar from "@/components/layout/Sidebar"

export default function SettingsPage() {

  return (
    <main className="flex min-h-screen bg-slate-950 text-white">

      <Sidebar />

      <section className="flex-1 p-10 max-w-3xl">

        <h1 className="text-6xl font-black mb-10">
          Settings
        </h1>

        <div className="space-y-6">

          <input
            placeholder="Farm Name"
            className="w-full p-5 rounded-2xl bg-white/5 border border-white/10"
          />

          <input
            placeholder="Wallet Address"
            className="w-full p-5 rounded-2xl bg-white/5 border border-white/10"
          />

          <button className="px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 transition">
            Save Settings
          </button>

        </div>

      </section>

    </main>
  )
}