"use client"

import { useState } from "react"

import Sidebar from "@/components/layout/Sidebar"
import StatsCard from "@/components/dashboard/StatsCard"

interface Batch {
  product: string
  quality: number
  status: string
}

export default function FarmerPage() {

  const [product, setProduct] = useState("")
  const [location, setLocation] = useState("")
  const [batchId, setBatchId] = useState("")

  const [batches, setBatches] = useState<Batch[]>([
    {
      product: "Organic Tomatoes",
      quality: 94,
      status: "Verified"
    },
    {
      product: "Fresh Carrots",
      quality: 98,
      status: "Verified"
    }
  ])

  const handleAddBatch = () => {

    if (!product || !location || !batchId) {
      alert("Please fill all fields")
      return
    }

    const qualityScore =
      Math.floor(Math.random() * 10) + 90

    const newBatch = {
      product,
      quality: qualityScore,
      status: "Verified"
    }

    setBatches([...batches, newBatch])

    setProduct("")
    setLocation("")
    setBatchId("")

    alert("Batch Uploaded Successfully")
  }

  return (
    <main className="flex bg-slate-950 text-white min-h-screen">

      <Sidebar />

      <section className="flex-1 p-10 overflow-y-auto">

        <div className="mb-14">

          <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-5 font-bold">
            FARMER DASHBOARD
          </p>

          <h1 className="text-6xl font-black mb-6">
            Farm Analytics
          </h1>

          <p className="text-slate-400 text-xl">
            Manage crop batches, AI verification and blockchain tracking.
          </p>

        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-14">

          <StatsCard
            title="Revenue"
            value="₹48K"
          />

          <StatsCard
            title="Batches"
            value={String(batches.length)}
          />

          <StatsCard
            title="AI Quality"
            value="96%"
          />

          <StatsCard
            title="Shipments"
            value="142"
          />

        </div>

        <div className="mb-14">

          <h2 className="text-4xl font-black mb-8">
            Crop Inventory
          </h2>

          <div className="grid lg:grid-cols-3 gap-6">

            {batches.map((batch, index) => (

              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-[30px] p-6 hover:bg-white/10 transition"
              >

                <div className="flex justify-between items-start mb-8">

                  <div>

                    <p className="text-slate-400 mb-2">
                      Product
                    </p>

                    <h2 className="text-2xl font-bold">
                      {batch.product}
                    </h2>

                  </div>

                  <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                    ✓
                  </div>

                </div>

                <div className="space-y-4">

                  <div className="flex justify-between">

                    <span className="text-slate-400">
                      AI Quality
                    </span>

                    <span className="text-cyan-400 font-bold">
                      {batch.quality}%
                    </span>

                  </div>

                  <div className="flex justify-between">

                    <span className="text-slate-400">
                      Blockchain
                    </span>

                    <span className="text-green-400 font-bold">
                      {batch.status}
                    </span>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

        <div className="bg-white/5 border border-white/10 rounded-[35px] p-10">

          <h2 className="text-4xl font-black mb-8">
            Upload Crop Batch
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            <input
              value={product}
              onChange={(e) =>
                setProduct(e.target.value)
              }
              placeholder="Crop Name"
              className="bg-slate-900 border border-white/10 rounded-2xl p-5 outline-none"
            />

            <input
              placeholder="Harvest Date"
              className="bg-slate-900 border border-white/10 rounded-2xl p-5 outline-none"
            />

            <input
              value={location}
              onChange={(e) =>
                setLocation(e.target.value)
              }
              placeholder="Location"
              className="bg-slate-900 border border-white/10 rounded-2xl p-5 outline-none"
            />

            <input
              value={batchId}
              onChange={(e) =>
                setBatchId(e.target.value)
              }
              placeholder="Batch ID"
              className="bg-slate-900 border border-white/10 rounded-2xl p-5 outline-none"
            />

          </div>

          <button
            onClick={handleAddBatch}
            className="mt-8 px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 transition text-lg font-bold"
          >
            Upload Batch
          </button>

        </div>

      </section>

    </main>
  )
}