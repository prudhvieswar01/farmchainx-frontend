"use client"

import { useState } from "react"

import Sidebar from "@/components/layout/Sidebar"
import StatsCard from "@/components/dashboard/StatsCard"

interface Product {
  name: string
  freshness: number
  stock: number
}

export default function RetailerPage() {

  const [products, setProducts] = useState<Product[]>([
    {
      name: "Organic Tomatoes",
      freshness: 94,
      stock: 120
    },
    {
      name: "Fresh Carrots",
      freshness: 91,
      stock: 85
    }
  ])

  const [productName, setProductName] = useState("")
  const [stock, setStock] = useState("")

  const handleReceiveShipment = () => {

    if (!productName || !stock) {
      alert("Fill all fields")
      return
    }

    const freshness =
      Math.floor(Math.random() * 10) + 90

    const newProduct = {
      name: productName,
      freshness,
      stock: Number(stock)
    }

    setProducts([...products, newProduct])

    setProductName("")
    setStock("")

    alert("Shipment Received")
  }

  return (
    <main className="flex min-h-screen bg-slate-950 text-white">

      <Sidebar />

      <section className="flex-1 p-10 overflow-y-auto">

        <div className="mb-14">

          <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-5 font-bold">
            RETAILER DASHBOARD
          </p>

          <h1 className="text-6xl font-black mb-6">
            Retail Inventory
          </h1>

          <p className="text-slate-400 text-xl">
            Monitor freshness, inventory and QR traceability.
          </p>

        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-14">

          <StatsCard
            title="Inventory"
            value={String(products.length)}
          />

          <StatsCard
            title="Freshness"
            value="95%"
          />

          <StatsCard
            title="QR Generated"
            value="284"
          />

          <StatsCard
            title="Retail Sales"
            value="₹92K"
          />

        </div>

        <div className="mb-14">

          <h2 className="text-4xl font-black mb-8">
            Retail Products
          </h2>

          <div className="grid lg:grid-cols-3 gap-6">

            {products.map((product, index) => (

              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-[30px] p-6"
              >

                <div className="flex justify-between items-start mb-8">

                  <div>

                    <p className="text-slate-400 mb-2">
                      Product
                    </p>

                    <h2 className="text-2xl font-bold">
                      {product.name}
                    </h2>

                  </div>

                  <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                    ✓
                  </div>

                </div>

                <div className="space-y-4">

                  <div className="flex justify-between">

                    <span className="text-slate-400">
                      Freshness
                    </span>

                    <span className="text-cyan-400 font-bold">
                      {product.freshness}%
                    </span>

                  </div>

                  <div className="flex justify-between">

                    <span className="text-slate-400">
                      Stock
                    </span>

                    <span className="font-bold">
                      {product.stock}
                    </span>

                  </div>

                </div>

                <button className="w-full mt-8 bg-blue-600 hover:bg-blue-500 transition rounded-2xl p-4 font-bold">

                  Generate QR

                </button>

              </div>

            ))}

          </div>

        </div>

        <div className="bg-white/5 border border-white/10 rounded-[35px] p-10 mb-14">

          <h2 className="text-4xl font-black mb-8">
            Receive Shipment
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            <input
              value={productName}
              onChange={(e) =>
                setProductName(e.target.value)
              }
              placeholder="Product Name"
              className="bg-slate-900 border border-white/10 rounded-2xl p-5 outline-none"
            />

            <input
              value={stock}
              onChange={(e) =>
                setStock(e.target.value)
              }
              placeholder="Stock Quantity"
              className="bg-slate-900 border border-white/10 rounded-2xl p-5 outline-none"
            />

          </div>

          <button
            onClick={handleReceiveShipment}
            className="mt-8 px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 transition text-lg font-bold"
          >
            Receive Shipment
          </button>

        </div>

        <div className="bg-white/5 border border-white/10 rounded-[35px] p-10">

          <h2 className="text-4xl font-black mb-10">
            Shelf Life Alerts
          </h2>

          <div className="space-y-6">

            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-6">

              <h3 className="text-2xl font-bold text-yellow-400 mb-2">
                Fresh Lettuce
              </h3>

              <p className="text-slate-300">
                Shelf life expires in 2 days
              </p>

            </div>

            <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6">

              <h3 className="text-2xl font-bold text-red-400 mb-2">
                Organic Spinach
              </h3>

              <p className="text-slate-300">
                Immediate clearance recommended
              </p>

            </div>

          </div>

        </div>

      </section>

    </main>
  )
}