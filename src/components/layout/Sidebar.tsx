"use client"

import Link from "next/link"
import {
  LayoutDashboard,
  Package,
  BarChart3,
  Truck,
  Settings
} from "lucide-react"

export default function Sidebar() {
  return (
    <aside className="w-[280px] min-h-screen bg-slate-950 border-r border-white/5 p-6">

      <h1 className="text-3xl font-black text-white mb-14">
        FarmChainX
      </h1>

      <div className="space-y-3">

        <Link
          href="/farmer"
          className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition text-slate-300 hover:text-white"
        >
          <LayoutDashboard size={22} />
          Dashboard
        </Link>

        <Link
          href="/products"
          className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition text-slate-300 hover:text-white"
        >
          <Package size={22} />
          Products
        </Link>

        <Link
          href="/analytics"
          className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition text-slate-300 hover:text-white"
        >
          <BarChart3 size={22} />
          Analytics
        </Link>

        <Link
          href="/tracking"
          className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition text-slate-300 hover:text-white"
        >
          <Truck size={22} />
          Tracking
        </Link>

        <Link
          href="/settings"
          className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition text-slate-300 hover:text-white"
        >
          <Settings size={22} />
          Settings
        </Link>

      </div>

    </aside>
  )
}