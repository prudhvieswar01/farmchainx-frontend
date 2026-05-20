import Sidebar from "@/components/layout/Sidebar"

export default function AnalyticsPage() {

  return (
    <main className="flex min-h-screen bg-slate-950 text-white">

      <Sidebar />

      <section className="flex-1 p-10">

        <h1 className="text-6xl font-black mb-8">
          Analytics
        </h1>

        <div className="grid grid-cols-3 gap-6">

          <div className="bg-white/5 p-10 rounded-3xl">
            Revenue Analytics
          </div>

          <div className="bg-white/5 p-10 rounded-3xl">
            Crop Performance
          </div>

          <div className="bg-white/5 p-10 rounded-3xl">
            AI Reports
          </div>

        </div>

      </section>

    </main>
  )
}