import Sidebar from "@/components/layout/Sidebar"

export default function TrackingPage() {

  return (
    <main className="flex min-h-screen bg-slate-950 text-white">

      <Sidebar />

      <section className="flex-1 p-10">

        <h1 className="text-6xl font-black mb-8">
          Shipment Tracking
        </h1>

        <div className="space-y-6">

          <div className="bg-white/5 p-8 rounded-3xl">
            Batch FCX-291 → In Transit
          </div>

          <div className="bg-white/5 p-8 rounded-3xl">
            Batch FCX-883 → Delivered
          </div>

          <div className="bg-white/5 p-8 rounded-3xl">
            Batch FCX-992 → Processing
          </div>

        </div>

      </section>

    </main>
  )
}