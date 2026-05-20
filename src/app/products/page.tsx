import Sidebar from "@/components/layout/Sidebar"

export default function ProductsPage() {

  return (
    <main className="flex min-h-screen bg-slate-950 text-white">

      <Sidebar />

      <section className="flex-1 p-10">

        <h1 className="text-6xl font-black mb-10">
          Products
        </h1>

        <div className="grid grid-cols-3 gap-6">

          <div className="bg-white/5 p-8 rounded-3xl">
            Organic Tomatoes
          </div>

          <div className="bg-white/5 p-8 rounded-3xl">
            Fresh Carrots
          </div>

          <div className="bg-white/5 p-8 rounded-3xl">
            Green Lettuce
          </div>

        </div>

      </section>

    </main>
  )
}