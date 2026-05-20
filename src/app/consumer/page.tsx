"use client"

import { useState } from "react"

import Sidebar from "@/components/layout/Sidebar"

export default function ConsumerPage() {

  const [batchId, setBatchId] = useState("")
  const [searched, setSearched] = useState(false)

  const handleSearch = () => {

    if (!batchId) {
      alert("Enter Batch ID")
      return
    }

    setSearched(true)
  }

  return (
    <main className="flex min-h-screen bg-slate-950 text-white">

      <Sidebar />

      <section className="flex-1 p-10 overflow-y-auto">

        <div className="mb-14">

          <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-5 font-bold">
            CONSUMER PLATFORM
          </p>

          <h1 className="text-6xl font-black mb-6">
            Product Traceability
          </h1>

          <p className="text-slate-400 text-xl">
            Verify agricultural products using blockchain and AI.
          </p>

        </div>

        <div className="bg-white/5 border border-white/10 rounded-[35px] p-8 mb-12">

          <div className="flex gap-5">

            <input
              value={batchId}
              onChange={(e) =>
                setBatchId(e.target.value)
              }
              placeholder="Enter Batch ID"
              className="flex-1 bg-slate-900 border border-white/10 rounded-2xl p-5 outline-none"
            />

            <button
              onClick={handleSearch}
              className="px-8 py-5 rounded-2xl bg-blue-600 hover:bg-blue-500 transition font-bold"
            >
              Verify
            </button>

          </div>

        </div>

        {searched && (

          <div className="space-y-10">

            <div className="grid lg:grid-cols-3 gap-6">

              <div className="bg-white/5 border border-white/10 rounded-[30px] p-8">

                <p className="text-slate-400 mb-3">
                  Product
                </p>

                <h2 className="text-3xl font-black">
                  Organic Tomatoes
                </h2>

              </div>

              <div className="bg-white/5 border border-white/10 rounded-[30px] p-8">

                <p className="text-slate-400 mb-3">
                  AI Quality Score
                </p>

                <h2 className="text-5xl font-black text-cyan-400">
                  96%
                </h2>

              </div>

              <div className="bg-white/5 border border-white/10 rounded-[30px] p-8">

                <p className="text-slate-400 mb-3">
                  Blockchain Status
                </p>

                <h2 className="text-4xl font-black text-green-400">
                  Verified
                </h2>

              </div>

            </div>

            <div className="bg-white/5 border border-white/10 rounded-[35px] p-10">

              <h2 className="text-4xl font-black mb-10">
                Supply Chain Timeline
              </h2>

              <div className="space-y-8">

                <div className="flex items-start gap-6">

                  <div className="w-5 h-5 rounded-full bg-cyan-400 mt-2" />

                  <div>

                    <h3 className="text-2xl font-bold mb-2">
                      Harvested
                    </h3>

                    <p className="text-slate-400">
                      Farmed in Hyderabad on May 12, 2026
                    </p>

                  </div>

                </div>

                <div className="flex items-start gap-6">

                  <div className="w-5 h-5 rounded-full bg-cyan-400 mt-2" />

                  <div>

                    <h3 className="text-2xl font-bold mb-2">
                      AI Verification
                    </h3>

                    <p className="text-slate-400">
                      Product passed AI freshness and quality checks
                    </p>

                  </div>

                </div>

                <div className="flex items-start gap-6">

                  <div className="w-5 h-5 rounded-full bg-cyan-400 mt-2" />

                  <div>

                    <h3 className="text-2xl font-bold mb-2">
                      Shipment
                    </h3>

                    <p className="text-slate-400">
                      Batch shipped to retail warehouse
                    </p>

                  </div>

                </div>

                <div className="flex items-start gap-6">

                  <div className="w-5 h-5 rounded-full bg-green-400 mt-2" />

                  <div>

                    <h3 className="text-2xl font-bold mb-2">
                      Retail Store
                    </h3>

                    <p className="text-slate-400">
                      Available for consumer purchase
                    </p>

                  </div>

                </div>

              </div>

            </div>

            <div className="grid lg:grid-cols-2 gap-6">

              <div className="bg-white/5 border border-white/10 rounded-[35px] p-10">

                <h2 className="text-3xl font-black mb-6">
                  Shipment Details
                </h2>

                <div className="space-y-5 text-lg">

                  <div className="flex justify-between">
                    <span className="text-slate-400">
                      Batch ID
                    </span>

                    <span>
                      FCX-9921
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-400">
                      Origin
                    </span>

                    <span>
                      Hyderabad
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-400">
                      Destination
                    </span>

                    <span>
                      Retail Hub
                    </span>
                  </div>

                </div>

              </div>

              <div className="bg-white/5 border border-white/10 rounded-[35px] p-10">

                <h2 className="text-3xl font-black mb-6">
                  QR Verification
                </h2>

                <div className="flex items-center justify-center h-[220px]">

                  <div className="w-[180px] h-[180px] bg-white rounded-2xl flex items-center justify-center text-black font-black text-xl">
                    QR
                  </div>

                </div>

              </div>

            </div>

          </div>

        )}

      </section>

    </main>
  )
}