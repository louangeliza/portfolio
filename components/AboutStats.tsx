"use client"
import { motion } from "framer-motion"

export default function AboutStats() {
  const stats = [
    { label: "Projects Completed", value: "10 +" },
    { label: "Deployed Apps", value: "6 +" },
    { label: "Hackathons", value: "3 +" },
    { label: "Bootcamps", value: "4" },
    { label: "Years Experience", value: "5" },
    { label: "Clients", value: "10 +" },
  ]

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto border-t border-zinc-200 dark:border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        {/* LEFT SIDE: BIO */}
        <div>
          <h2 className="text-sm font-bold tracking-[0.3em] text-blue-600 uppercase mb-6">Profile</h2>
          <h3 className="text-4xl md:text-5xl font-black tracking-tighter mb-8 leading-[1.1]">
            Hi, I’m Liza, <br/>
            a developer based in <span className="text-blue-600">Kigali.</span>
          </h3>
          <div className="space-y-6 text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">
            <p>
              I help turn ideas into reliable, well-crafted digital solutions. My work focuses on clean design, 
              stability, and modern technologies that are both relevant and scalable.
            </p>
            <p>
              I’m open to job opportunities, collaborations, mentorship, and meaningful projects where 
              I can contribute and grow.
            </p>
            <p className="text-zinc-900 dark:text-white font-bold italic">
              Let’s build technology that lasts.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE: STATS GRID */}
        <div>
          <p className="text-[10px] font-mono text-zinc-400 uppercase mb-6 tracking-[0.2em]">
            Quick stats
          </p>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <motion.div 
                key={stat.label}
                whileHover={{ y: -5 }}
                className="flex flex-col items-center justify-center text-center p-6 md:p-8 rounded-[2rem] bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 transition-colors hover:border-blue-600/30 group cursor-default"
              >
                <p className="text-[10px] font-mono text-zinc-400 uppercase mb-2 tracking-widest group-hover:text-blue-600 transition-colors">
                  {stat.label}
                </p>
                <p className="text-3xl md:text-4xl font-black tracking-tighter text-blue-600">
                  {stat.value}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
