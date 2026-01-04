"use client"

import { motion } from "framer-motion"

const projects = [
  { title: "AI Dashboard", category: "Full Stack", size: "md:col-span-2 md:row-span-2" },
  { title: "Mobile Wallet", category: "Design", size: "md:col-span-1 md:row-span-1" },
  { title: "E-commerce", category: "Next.js", size: "md:col-span-1 md:row-span-2" },
  { title: "Cloud UI", category: "SaaS", size: "md:col-span-1 md:row-span-1" },
]

export default function ProjectGrid() {
  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
      <h3 className="text-2xl font-bold mb-10 tracking-tighter">SELECTED WORKS</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[250px]">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className={`${project.size} rounded-[2rem] p-10 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-end group cursor-pointer overflow-hidden relative shadow-sm`}
          >
            <div className="z-10 relative">
              <span className="text-xs font-mono text-blue-500 font-bold uppercase tracking-widest">{project.category}</span>
              <h4 className="text-3xl font-bold mt-2 tracking-tight">{project.title}</h4>
            </div>
            
            {/* Hover Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
