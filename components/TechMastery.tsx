"use client"
import { motion } from "framer-motion"

const skillGroups = [
  { 
    name: 'Frontend Core', 
    level: 99, 
    skills: [
      { name: 'HTML5', slug: 'html5/html5-original.svg' },
      { name: 'CSS3', slug: 'css3/css3-original.svg' },
      { name: 'Tailwind', slug: 'tailwindcss/tailwindcss-original.svg' }
    ]
  },
  { 
    name: 'Scripting & Type Safety', 
    level: 95, 
    skills: [
      { name: 'JavaScript', slug: 'javascript/javascript-original.svg' },
      { name: 'TypeScript', slug: 'typescript/typescript-original.svg' },
      { name: 'PHP', slug: 'php/php-original.svg' }
    ]
  },
  { 
    name: 'Modern Frameworks & CMS', // Updated name
    level: 90, 
    skills: [
      { name: 'React', slug: 'react/react-original.svg' },
      { name: 'Next.js', slug: 'nextjs/nextjs-original.svg' },
      { name: 'Laravel', slug: 'laravel/laravel-original.svg' },
      { name: 'WordPress', slug: 'wordpress/wordpress-plain.svg' } // Added WordPress
    ]
  },
  { 
    name: 'Databases', 
    level: 90, 
    skills: [
      { name: 'PostgreSQL', slug: 'postgresql/postgresql-original.svg' },
      { name: 'MySQL', slug: 'mysql/mysql-original.svg' },
      { name: 'Firebase', slug: 'firebase/firebase-plain.svg' }
    ]
  },
  { 
    name: 'Mobile & Game Dev', 
    level: 85, 
    skills: [
      { name: 'React Native', slug: 'react/react-original.svg' }, 
      { name: 'Unity', slug: 'unity/unity-original.svg' }
    ]
  },
  { 
    name: 'Infrastructure & OS', 
    level: 80, 
    skills: [
      { name: 'Linux', slug: 'linux/linux-original.svg' },
      { name: 'Docker', slug: 'docker/docker-original.svg' },
      { name: 'Kubernetes', slug: 'kubernetes/kubernetes-plain.svg' }
    ]
  },
  { 
    name: 'Systems Programming', 
    level: 75, 
    skills: [
      { name: 'Java', slug: 'java/java-original.svg' },
      { name: 'Python', slug: 'python/python-original.svg' },
      { name: 'C/C++', slug: 'cplusplus/cplusplus-original.svg' }
    ]
  },
  { 
    name: 'Workflow', 
    level: 85, 
    skills: [
      { name: 'Git', slug: 'git/git-original.svg' }
    ]
  }
];

export default function TechMastery() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <h2 className="text-sm font-bold tracking-[0.3em] text-blue-600 uppercase mb-16 text-center md:text-left">
        Tech Mastery
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
        {skillGroups.map((group) => (
          <div key={group.name} className="flex flex-col gap-3 group">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2 overflow-hidden">
                  {group.skills.map((s) => (
                    <div key={s.name} className="inline-block h-8 w-8 rounded-lg bg-white dark:bg-zinc-900 p-1.5 shadow-sm ring-2 ring-white dark:ring-zinc-950 transition-transform group-hover:translate-y-[-2px]">
                      <img 
                        src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${s.slug}`} 
                        alt={s.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  ))}
                </div>
                <span className="font-bold text-[10px] md:text-xs uppercase tracking-widest text-zinc-600 dark:text-zinc-400 ml-1">
                  {group.name}
                </span>
              </div>
              <span className="font-mono text-sm font-black text-blue-600">
                {group.level}%
              </span>
            </div>

            <div className="h-[6px] w-full bg-zinc-100 dark:bg-white/5 rounded-full overflow-hidden border border-zinc-200 dark:border-white/5">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: `${group.level}%` }}
                viewport={{ once: true }} // Ensures animation only plays once
                transition={{ duration: 1.5, ease: "circOut" }}
                className="h-full bg-blue-600 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.3)]"
              />
            </div>
            
            <div className="flex flex-wrap gap-x-2">
              {group.skills.map((s, idx) => (
                <span key={s.name} className="text-[9px] font-mono text-zinc-400 uppercase tracking-tighter">
                  {s.name}{idx !== group.skills.length - 1 ? " //" : ""}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
