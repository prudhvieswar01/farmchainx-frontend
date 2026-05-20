"use client"

import { useState } from "react"

import Sidebar from "@/components/layout/Sidebar"
import StatsCard from "@/components/dashboard/StatsCard"

interface Batch {
  product: string
  quantity: number
  price: number
  quality: number
}

export default function BuyerPage() {

  const [batches] = useState<Batch[]>([
    {
      product: "Organic Tomatoes",
      quantity: 120,
      price: 48,
      quality: 96
    },
    {
      product: "Fresh Carrots",
      quantity: 200,
      price: 35,
      quality: 92
    },
    {
      product: "Green Lettuce",
      quantity: 80,
      price: 28,
      quality: 95
    }
  ])

  const [orders, setOrders] = useState<string[]>([])

  const handlePurchase = (product: string) => {

    setOrders([
      ...orders,
      `${product} Order Confirmed`
    ])

    alert(`${product} purchased successfully`)
  }

  return (
    <main className="flex min-h-screen bg-slate-950 text-white">

      <Sidebar />

      <section className="flex-1 p-10 overflow-y-auto">

        <div className="mb-14">

          <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-5 font-bold">
            BUYER DASHBOARD
          </p>

          <h1 className="text-6xl font-black mb-6">
            Procurement Marketplace
          </h1>

          <p className="text-slate-400 text-xl">
            Purchase verified agricultural products directly from farms.
          </p>

        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-14">

          <StatsCard
            title="Available Batches"
            value="28"
          />

          <StatsCard
            title="Orders"
            value={String(orders.length)}
          />

          <StatsCard
            title="AI Verified"
            value="96%"
          />

          <StatsCard
            title="Logistics"
            value="18"
          />

        </div>

        <div className="mb-14">

          <h2 className="text-4xl font-black mb-8">
            Available Crop Batches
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

                <div className="space-y-4 mb-8">

                  <div className="flex justify-between">

                    <span className="text-slate-400">
                      Quantity
                    </span>

                    <span className="font-bold">
                      {batch.quantity} kg
                    </span>

                  </div>

                  <div className="flex justify-between">

                    <span className="text-slate-400">
                      Price
                    </span>

                    <span className="font-bold">
                      ₹{batch.price}/kg
                    </span>

                  </div>

                  <div className="flex justify-between">

                    <span className="text-slate-400">
                      AI Quality
                    </span>

                    <span className="text-cyan-400 font-bold">
                      {batch.quality}%
                    </span>

                  </div>

                </div>

                <button
                  onClick={() =>
                    handlePurchase(batch.product)
                  }
                  className="w-full bg-blue-600 hover:bg-blue-500 transition rounded-2xl p-4 font-bold"
                >
                  Purchase Bulk
                </button>

              </div>

            ))}

          </div>

        </div>

        <div className="bg-white/5 border border-white/10 rounded-[35px] p-10 mb-14">

          <h2 className="text-4xl font-black mb-10">
            Purchase Orders
          </h2>

          {orders.length === 0 ? (

            <p className="text-slate-400 text-lg">
              No purchase orders yet
            </p>

          ) : (

            <div className="space-y-5">

              {orders.map((order, index) => (

                <div
                  key={index}
                  className="bg-slate-900 border border-white/10 rounded-2xl p-6"
                >

                  <div className="flex justify-between items-center">

                    <div>

                      <h3 className="text-2xl font-bold mb-2">
                        {order}
                      </h3>

                      <p className="text-slate-400">
                        Blockchain transaction verified
                      </p>

                    </div>

                    <div className="text-green-400 font-bold">
                      Completed
                    </div>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

        <div className="bg-white/5 border border-white/10 rounded-[35px] p-10">

          <h2 className="text-4xl font-black mb-10">
            Logistics Tracking
          </h2>

          <div className="space-y-6">

            <div className="bg-slate-900 border border-white/10 rounded-2xl p-6">

              <div className="flex justify-between items-center">

                <div>

                  <h3 className="text-2xl font-bold mb-2">
                    Organic Tomatoes Shipment
                  </h3>

                  <p className="text-slate-400">
                    Estimated arrival: 2 Days
                  </p>

                </div>

                <div className="text-cyan-400 font-bold">
                  In Transit
                </div>

              </div>

            </div>

            <div className="bg-slate-900 border border-white/10 rounded-2xl p-6">

              <div className="flex justify-between items-center">

                <div>

                  <h3 className="text-2xl font-bold mb-2">
                    Fresh Carrots Shipment
                  </h3>

                  <p className="text-slate-400">
                    Estimated arrival: Tomorrow
                  </p>

                </div>

                <div className="text-green-400 font-bold">
                  Delivered
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  )
}