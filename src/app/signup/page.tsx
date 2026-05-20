"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function SignupPage() {

  const router = useRouter()

  const [role, setRole] = useState("farmer")

  const handleSignup = () => {

    if (role === "farmer") {
      router.push("/farmer")
    }

    if (role === "buyer") {
      router.push("/buyer")
    }

    if (role === "retailer") {
      router.push("/retailer")
    }

    if (role === "consumer") {
      router.push("/consumer")
    }

  }

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center text-white">

      <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-[35px] p-10">

        <h1 className="text-5xl font-black mb-10">
          Sign Up
        </h1>

        <div className="space-y-5">

          <input
            placeholder="Full Name"
            className="w-full bg-slate-900 border border-white/10 rounded-2xl p-5 outline-none"
          />

          <input
            placeholder="Email"
            className="w-full bg-slate-900 border border-white/10 rounded-2xl p-5 outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full bg-slate-900 border border-white/10 rounded-2xl p-5 outline-none"
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full bg-slate-900 border border-white/10 rounded-2xl p-5 outline-none"
          >

            <option value="farmer">
              Farmer
            </option>

            <option value="buyer">
              Buyer
            </option>

            <option value="retailer">
              Retailer
            </option>

            <option value="consumer">
              Consumer
            </option>

          </select>

          <button
            onClick={handleSignup}
            className="w-full bg-blue-600 hover:bg-blue-500 transition rounded-2xl p-5 font-bold"
          >
            Create Account
          </button>

        </div>

      </div>

    </main>
  )
}