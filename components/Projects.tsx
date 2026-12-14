"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, Github, ChevronDown, ChevronUp, Gamepad2, Newspaper, Database, Globe } from "lucide-react"

const projects = [
  {
    title: "Windmart Supermarket MIS",
    desc: "A multi-store supermarket management system with point of sale, inventory and expiry tracking, purchasing, supplier and employee management, and daily, weekly, and monthly reports. The public demo uses session-only mock data, so changes reset when the page is refreshed.",
    tech: ["React", "TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL", "Tailwind CSS"],
    size: "md:col-span-3",
    category: "Full-Stack · Management System",
    github: "https://github.com/louangeliza/screenshot-perfect/tree/backend/setup",
    live: "https://supermarket-mis-demo-nine.vercel.app",
    featured: true
  },
  // --- ROW 1 (Initial 4) ---
 {
  title: "Liza Notes — Personal Blog",
  desc: "A personal blog and headless CMS project built with Next.js 15, React, and Tailwind CSS, using WordPress.com as the content backend via the REST API. Features a custom newsletter subscription flow, dynamic post and comment rendering, and a fully responsive editorial design system. Deployed on Vercel.",
  tech: ["Next.js", "React", "Tailwind CSS", "WordPress REST API", "Vercel"],
  size: "md:col-span-1",
  category: "Frontend",
  github: "",
  live: "https://personal-repo-brown.vercel.app"
},
  { 
  title: "Murakaza Restaurant", 
  desc: "A modern restaurant website designed to showcase menu offerings, gallery visuals, and reservation flows. Built with a responsive, component-based frontend and smooth user interactions to create an engaging dining experience online.", 
  tech: ["React", "TypeScript", "Tailwind", "Vite"], 
  size: "md:col-span-1",
  category: "Frontend",
  github: "",
  live: "https://murakaza.netlify.app"
},
  { 
    title: "EcoSync MongoDB", 
    desc: "Non-relational data aggregator for environmental sensors. Optimized for high-velocity write operations and schema-less data.", 
    tech: ["MongoDB", "Express", "JS"], 
    size: "md:col-span-1",
    category: "NoSQL",
    github: "",
    live: ""

  },
{
  title: "TV1 Prime",
  desc: "Digital media platform for TV1 Rwanda providing live TV streaming, news, video-on-demand content, radio streaming, notifications, and multimedia access across devices.", 
  tech: ["React", "Node.js", "MongoDB", "REST API"],
  size: "md:col-span-2",
  category: "Media & Streaming",
  github: "",
  live: "https://prime.tv1.rw/en"
},
  
  // --- ROW 2 (Next 4) ---
  { 
    title: "Shadow Realm RPG", 
    desc: "2D side-scroller built in Unity. Integrated C# scripts for procedural level generation and state-machine-based AI.", 
    tech: ["Unity", "C#", "Aseprite"], 
    size: "md:col-span-1",
    category: "Game Dev"
  },
  { 
    title: "DevPulse Newsletter", 
    desc: "Automated technical newsletter engine. Integrates headless WordPress via REST API to deliver curated content to 10k+ subscribers.", 
    tech: ["WordPress", "PHP", "React"], 
    size: "md:col-span-2",
    category: "Marketing Tech"
  },
  { 
    title: "Java Spring Fintech", 
    desc: "Banking microservice ensuring transactional ACID compliance with Hibernate ORM and Spring Security.", 
    tech: ["Java", "Spring Boot", "MySQL"], 
    size: "md:col-span-2",
    category: "Enterprise"
  },
  { 
    title: "Python Market Hub", 
    desc: "Data-mining dashboard utilizing Django and Pandas to visualize market trends scraped from global APIs.", 
    tech: ["Python", "Django", "Pandas"], 
    size: "md:col-span-1",
    category: "Data Science"
  },

  // --- ROW 3 (Final 4) ---
  { 
    title: "React Native Fitness", 
    desc: "Cross-platform mobile app for workout tracking. Features Firebase auth and offline-first data persistence.", 
    tech: ["React Native", "Firebase"], 
    size: "md:col-span-1",
    category: "Mobile"
  },
  { 
    title: "Kubernetes Cluster", 
    desc: "Infrastructure as Code project. Orchestrated a high-availability cluster for microservice scaling and auto-healing.", 
    tech: ["Kubernetes", "Linux", "Go"], 
    size: "md:col-span-1",
    category: "Infrastructure"
  },
  { 
    title: "Smart Contract DEX", 
    desc: "Decentralized exchange prototype focusing on secure C++ backend logic for ledger reconciliation.", 
    tech: ["C++", "Blockchain", "Linux"], 
    size: "md:col-span-1",
    category: "Systems"
  },
  { 
    title: "Interactive WebGL Mall", 
    desc: "3D virtual shopping environment built with Three.js. Real-time lighting and spatial audio integration.", 
    tech: ["Three.js", "WebGL", "Next.js"], 
    size: "md:col-span-3",
    category: "VR/AR"
  }
]

export default function Projects() {
  const [displayCount, setDisplayCount] = useState(4);
  
  const handleViewMore = () => {
    if (displayCount < projects.length) {
      setDisplayCount(prev => prev + 4);
    } else {
      setDisplayCount(4);
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const visibleProjects = projects.slice(0, displayCount);

  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div className="max-w-xl">
          <h2 className="text-sm font-bold tracking-[0.3em] text-blue-600 uppercase mb-4">Projects Arsenal</h2>
          <h3 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-none">Engineering <br/> Mastery.</h3>
        </div>
        
        <button 
          onClick={handleViewMore}
          className="group flex items-center gap-3 px-8 py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 transition-all rounded-2xl font-black text-xs uppercase tracking-widest cursor-trigger hover:scale-105 active:scale-95"
        >
          {displayCount >= projects.length ? (
            <>Collapse View <ChevronUp size={18} /></>
          ) : (
            <>Expand Arsenal ({displayCount}/{projects.length}) <ChevronDown size={18} /></>
          )}
        </button>
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((p, i) => (
            <motion.div 
              key={p.title}
              layout
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -10 }} 
              className={`${p.size} group relative overflow-hidden rounded-[2.5rem] bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/5 p-8 md:p-10 ${p.featured ? "md:p-10" : ""}`}
            >
              {p.featured && (
                <div className="relative z-10 mb-8 overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-950 shadow-xl">
                  <div className="flex items-center justify-between gap-4 border-b border-zinc-200 dark:border-white/10 px-5 py-3">
                    <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-blue-600" /><span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">Windmart · Store Dashboard</span></div>
                    <span className="text-[10px] font-semibold text-zinc-400">SYSTEM PREVIEW</span>
                  </div>
                  <div className="grid grid-cols-[92px_1fr] sm:grid-cols-[140px_1fr] min-h-[220px]">
                    <div className="space-y-3 border-r border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-zinc-900/70 p-3">
                      <div className="mb-5 h-3 w-14 rounded bg-blue-600/80" />
                      {["Dashboard", "Point of Sale", "Inventory", "Purchases", "Reports"].map((item, index) => <div key={item} className={`rounded-md px-2 py-2 text-[9px] sm:text-[10px] font-semibold ${index === 0 ? "bg-blue-600/10 text-blue-600" : "text-zinc-400"}`}>{item}</div>)}
                    </div>
                    <div className="space-y-4 p-4 sm:p-5">
                      <div className="flex items-center justify-between"><div><div className="text-sm font-black text-zinc-800 dark:text-zinc-100">Overview</div><div className="text-[9px] text-zinc-400">Store performance at a glance</div></div><div className="rounded-md bg-blue-600 px-3 py-1.5 text-[9px] font-bold text-white">This month</div></div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {[[ "Total Sales", "RWF 8.4M" ], [ "Orders", "1,284" ], [ "Products", "356" ], [ "Low Stock", "12" ]].map(([label, value]) => <div key={label} className="rounded-lg border border-zinc-200 dark:border-white/10 p-2 sm:p-3"><div className="text-[8px] sm:text-[9px] text-zinc-400">{label}</div><div className="mt-1 text-xs sm:text-sm font-black text-zinc-800 dark:text-zinc-100">{value}</div></div>)}
                      </div>
                      <div className="rounded-lg border border-zinc-200 dark:border-white/10 p-3"><div className="mb-3 text-[10px] font-bold text-zinc-600 dark:text-zinc-300">Sales overview</div><div className="flex h-16 items-end gap-2">{[34,55,42,76,60,88,68,96,72,82,58,100].map((height,index)=><div key={index} className="flex-1 rounded-t-sm bg-blue-600/70" style={{height:`${height}%`}} />)}</div></div>
                    </div>
                  </div>
                </div>
              )}
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <span className="text-[10px] font-mono font-black text-blue-600 uppercase tracking-widest bg-blue-100 dark:bg-blue-600/10 px-3 py-1 rounded-md">
                    {p.category}
                  </span>
                 <div className="flex gap-4">
  {p.github && (
    <a href={p.github} target="_blank" rel="noopener noreferrer">
      <Github size={20} className="text-zinc-400 hover:text-blue-600 cursor-trigger transition-colors" />
    </a>
  )}

  {p.live && (
    <a href={p.live} target="_blank" rel="noopener noreferrer">
      <ExternalLink size={20} className="text-zinc-400 hover:text-blue-600 cursor-trigger transition-colors" />
    </a>
  )}
</div>
                </div>

                <h3 className="text-2xl md:text-3xl font-black tracking-tighter mb-4 uppercase leading-tight">
                  {p.title}
                </h3>
                
                <p className="text-zinc-500 dark:text-zinc-400 mb-8 text-sm leading-relaxed font-medium">
                  {p.desc}
                </p>
                
                <div className="mt-auto flex flex-wrap gap-2">
                  {p.tech.map(t => (
                    <span key={t} className="text-[9px] font-bold px-3 py-1 rounded-lg bg-white dark:bg-black/30 border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 uppercase">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Decorative accent */}
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl -mb-16 -mr-16 group-hover:bg-blue-600/20 transition-all duration-500" />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
