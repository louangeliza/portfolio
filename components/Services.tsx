"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Layout, Smartphone, Gamepad2, Newspaper, Rocket, Plus, Minus, ArrowRight } from "lucide-react"

const services = [
  { 
    id: 1, 
    title: "Web Engineering", 
    desc: "Architecting scalable, SEO-optimized web platforms.", 
    longDesc: "Engineering high-performance web solutions ranging from rapid-response landing pages to complex enterprise dashboards. Focused on clean architecture, Core Web Vitals, and seamless state management using the modern React ecosystem.", 
    tags: ["Next.js", "TypeScript", "Tailwind"], 
    icon: <Layout className="text-blue-500" /> 
  },
  { 
    id: 2, 
    title: "Mobile Solutions", 
    desc: "Cross-platform development with native performance.", 
    longDesc: "Building robust iOS and Android applications using React Native. Expertly handling hardware integration, offline synchronization, and smooth UI/UX transitions to ensure consistent performance across all mobile devices.", 
    tags: ["React Native", "Firebase", "Mobile UI"], 
    icon: <Smartphone className="text-blue-500" /> 
  },
  { 
    id: 3, 
    title: "Interactive Systems", 
    desc: "Physics-based simulations and 3D web environments.", 
    longDesc: "Developing immersive digital experiences, from WebGL-powered 3D product configurators to complex 2D logic engines. Bridging the gap between creative design and mathematical precision using Unity and Three.js.", 
    tags: ["Three.js", "Unity", "C#"], 
    icon: <Gamepad2 className="text-blue-500" /> 
  },
  { 
    id: 4, 
    title: "Content Architecture", 
    desc: "Headless CMS and high-volume data platforms.", 
    longDesc: "Decoupling content from delivery via Headless CMS architectures. Providing high-availability systems for technical blogs and automated newsletter pipelines while maintaining absolute control over the data layer and security.", 
    tags: ["CMS", "REST API", "Automation"], 
    icon: <Newspaper className="text-blue-500" /> 
  },
  { 
    id: 5, 
    title: "Cloud & DevOps", 
    desc: "Automated deployment and resilient infrastructure.", 
    longDesc: "Implementing containerized workflows and CI/CD pipelines to guarantee 99.9% uptime. Leveraging Docker and AWS to ensure your production environment is auto-scalable, secure, and resilient under high traffic loads.", 
    tags: ["Docker", "AWS", "CI/CD"], 
    icon: <Rocket className="text-blue-500" /> 
  },
]

export default function Services() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <section id="services" className="py-24 px-6 max-w-6xl mx-auto">
      <h2 className="text-sm font-bold tracking-[0.2em] text-blue-600 uppercase mb-12 font-mono">Expertise</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <motion.div 
            layout
            key={s.id} 
            className="p-8 rounded-3xl bg-white/50 dark:bg-white/5 backdrop-blur-md border border-zinc-200/50 dark:border-white/10 hover:border-blue-500/50 transition-all group overflow-hidden h-fit flex flex-col"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="group-hover:scale-110 transition-transform">{s.icon}</div>
              <button 
                onClick={() => setExpandedId(expandedId === s.id ? null : s.id)}
                className="p-2 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-600 transition-colors cursor-trigger"
              >
                {expandedId === s.id ? <Minus size={16} /> : <Plus size={16} />}
              </button>
            </div>

            <motion.h3 layout="position" className="text-xl font-bold mb-2 uppercase tracking-tighter">
              {s.title}
            </motion.h3>
            
            <motion.p layout="position" className="text-zinc-600 dark:text-zinc-400 text-sm font-medium">
              {s.desc}
            </motion.p>

            <AnimatePresence>
              {expandedId === s.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-4 pt-4 border-t border-zinc-200 dark:border-white/10"
                >
                  <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-6 font-mono">
                    {s.longDesc}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {s.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-bold px-2 py-1 rounded bg-blue-500/10 text-blue-600 uppercase">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a 
                    href="#contact" 
                    className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-600 hover:text-blue-700 transition-all"
                  >
                    Inquire Project <ArrowRight size={14} />
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
