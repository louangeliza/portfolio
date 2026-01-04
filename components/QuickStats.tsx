"use client"
import { motion } from "framer-motion"

export default function QuickStats() {
  const stats = [
    { label: "EXP", value: "05", suffix: "Y" },
    { label: "LVL", value: "19", suffix: "" },
    { label: "OPS", value: "50", suffix: "+" },
    { label: "UPTIME", value: "99", suffix: "%" },
  ]

  return (
    <div className="w-full border-y border-zinc-100 dark:border-zinc-900 bg-white dark:bg-black py-12">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <div key={i} className="flex flex-col gap-1">
            <span className="text-[10px] font-bold text-blue-600 font-mono tracking-widest">{s.label}</span>
            <div className="flex items-baseline">
              <span className="text-5xl font-black tracking-tighter italic">{s.value}</span>
              <span className="text-xs font-bold ml-1 text-zinc-400">{s.suffix}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
