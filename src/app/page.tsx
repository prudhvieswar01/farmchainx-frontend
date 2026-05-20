"use client"

import { useRouter } from "next/navigation"

export default function HomePage() {

  const router = useRouter()

  return (
    <main className="min-h-screen bg-slate-950 text-white overflow-hidden">

      <section className="max-w-7xl mx-auto px-8 py-10">

        <nav className="flex items-center justify-between mb-24">

          <h1 className="text-3xl font-black tracking-tight">
            FarmChainX
          </h1>

          <div className="flex items-center gap-4">

            <button
              onClick={() => router.push("/login")}
              className="px-6 py-3 rounded-2xl border border-white/10 hover:bg-white/5 transition"
            >
              Login
            </button>

            <button
              onClick={() => router.push("/signup")}
              className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 transition font-semibold"
            >
              Sign Up
            </button>

          </div>

        </nav>

        <div className="grid lg:grid-cols-2 gap-20 items-center min-h-[70vh]">

          <div>

            <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-6 font-bold">
              AI + BLOCKCHAIN AGRICULTURE
            </p>

            <h1 className="text-7xl font-black leading-none mb-8">

              Future of
              <span className="block text-blue-500">
                Farm Traceability
              </span>

            </h1>

            <p className="text-slate-400 text-xl leading-relaxed max-w-2xl">

              FarmChainX helps farmers, retailers and consumers
              track agricultural products using blockchain and AI.

            </p>

          </div>

          <div className="relative">

            <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full" />

            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] p-10 h-[500px]">

              <div className="flex justify-between items-center mb-10">

                <div>
                  <p className="text-slate-400 mb-2">
                    AI Quality Score
                  </p>

                  <h2 className="text-5xl font-black text-cyan-400">
                    96%
                  </h2>
                </div>

                <div className="w-20 h-20 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 text-3xl">
                  ✓
                </div>

              </div>

              <div className="space-y-5">

                <div className="bg-white/5 rounded-2xl p-5">
                  <p className="text-slate-400 mb-2">
                    Product
                  </p>

                  <h3 className="text-2xl font-bold">
                    Organic Tomatoes
                  </h3>
                </div>

                <div className="bg-white/5 rounded-2xl p-5">
                  <p className="text-slate-400 mb-2">
                    Blockchain Status
                  </p>

                  <h3 className="text-2xl font-bold text-green-400">
                    Verified
                  </h3>
                </div>

                <div className="bg-white/5 rounded-2xl p-5">
                  <p className="text-slate-400 mb-2">
                    Supply Chain
                  </p>

                  <h3 className="text-2xl font-bold">
                    Farm → Retail → Consumer
                  </h3>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  )
}