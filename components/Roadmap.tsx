"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const steps = [
  { 
    id: 1, x: 12, y: 15, label: 'Inception', 
    details: 'Initiated my journey into software engineering, focusing on algorithmic foundations and computational thinking.', 
    icon: '🚀' 
  },
  { 
    id: 2, x: 32, y: 10, label: 'Modern Web Stack', 
    details: 'Mastered the core frontend trio (HTML5/CSS3/JS) and integrated non-relational database management via MongoDB for scalable data storage.', 
    icon: '🍃' 
  },
  { 
    id: 3, x: 52, y: 15, label: 'Production Deployment', 
    details: 'Leveraged freeCodeCamp curriculum to architect and deploy my first production-ready application, implementing CI/CD basics and managing cloud environment variables.', 
    icon: '🔥' 
  },
  { 
    id: 4, x: 72, y: 10, label: 'HerInTech Intensive', 
    details: 'Completed a rigorous onsite engineering bootcamp, focusing on collaborative development, code reviews, and agile methodologies.', 
    icon: '👩‍💻' 
  },
  { 
    id: 5, x: 88, y: 20, label: 'Global Collaboration', 
    details: 'Engaged with the Girls Who Code international network, aligning my development practices with industry-standard global curricula.', 
    icon: '💻' 
  },
  { 
    id: 6, x: 82, y: 40, label: 'RDBMS Mastery', 
    details: 'Specialized in server-side logic using PHP and architecting relational database schemas with MySQL and PostgreSQL.', 
    icon: '🐘' 
  },
  { 
    id: 7, x: 57, y: 35, label: 'Laravel Ecosystem', 
    details: 'Implemented enterprise-level backend solutions using the Laravel framework, leveraging Eloquent ORM and robust MVC patterns.', 
    icon: '🛠️' 
  },
  { 
    id: 8, x: 32, y: 40, label: 'Python Integration', 
    details: 'Developed scalable data processing services and REST APIs utilizing Python with the Flask and Django frameworks.', 
    icon: '🐍' 
  },
  { 
    id: 9, x: 12, y: 55, label: 'Enterprise Java', 
    details: 'Built distributed systems and secure microservices using Java Spring Boot and Hibernate for high-concurrency environments.', 
    icon: '☕' 
  },
  { 
    id: 10, x: 37, y: 65, label: 'DevOps & Virtualization', 
    details: 'Optimized SDLC pipelines through Git-based version control and containerized application delivery via Docker.', 
    icon: '🐳' 
  },
  { 
    id: 11, x: 67, y: 60, label: 'Competitive Engineering', 
    details: 'Demonstrated rapid prototyping and high-pressure problem solving during the RCA Hackathon series.', 
    icon: '🏆' 
  },
  { 
    id: 12, x: 86, y: 75, label: 'TV1 Rwanda Intership & Job', 
    details: 'Served as Backend & DevOps Engineer for a Media on Demand (MoD) platform. Architected scalable server logic and automated deployment pipelines for high-traffic media streaming.', 
    icon: '📺' 
  },
  { 
    id: 13, x: 62, y: 85, label: 'CMS Solutions', 
    details: 'Engineered custom WordPress architectures and headless CMS integrations to deliver high-performance content management systems.', 
    icon: '🎨' 
  },
  { 
    id: 14, x: 32, y: 80, label: 'Open Source Strategy', 
    details: 'Actively contributing to the global developer community through public repository maintenance and code reviews.', 
    icon: '🌍' 
  },
  { 
    id: 15, x: 12, y: 92, label: 'Industry Ready', 
    details: 'Now seeking to leverage this comprehensive full-stack expertise in a professional environment to drive technical innovation.', 
    icon: '✨' 
  },
];

export default function Roadmap() {
  const [activeStep, setActiveStep] = useState(steps[0]);
  const [isTraveling, setIsTraveling] = useState(false);

  const handleStepClick = async (targetStep: typeof steps[0]) => {
    if (isTraveling || targetStep.id === activeStep.id) return;
    
    setIsTraveling(true);
    const startId = activeStep.id;
    const endId = targetStep.id;
    const direction = endId > startId ? 1 : -1;

    // Sequential walking logic
    for (let i = startId; direction === 1 ? i <= endId : i >= endId; i += direction) {
      const current = steps.find(s => s.id === i);
      if (current) {
        setActiveStep(current);
        await new Promise(resolve => setTimeout(resolve, 120)); // Speed of travel
      }
    }
    setIsTraveling(false);
  };

  return (
    <section className="py-24 px-4 md:px-6 max-w-full overflow-x-hidden relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold tracking-[0.3em] text-blue-600 uppercase mb-4 font-mono">Professional Timeline</h2>
          <h3 className="text-3xl md:text-5xl font-black tracking-tighter uppercase">Technical Progression</h3>
        </div>

        <div className="flex flex-col lg:flex-row w-full bg-white/40 dark:bg-white/5 rounded-[2rem] md:rounded-[3rem] border border-zinc-200 dark:border-white/10 shadow-2xl backdrop-blur-md overflow-hidden relative">
          
          <div className="relative w-full lg:w-[65%] h-[450px] md:h-[650px] border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-white/10 bg-zinc-50/20 dark:bg-transparent overflow-hidden">
            <div className="absolute inset-0 w-full h-full overflow-hidden">
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                {steps.map((step, index) => {
                  if (index === steps.length - 1) return null;
                  const next = steps[index + 1];
                  const curve = index % 2 === 0 ? 5 : -5;
                  const isCompleted = next.id <= activeStep.id;

                  return (
                    <motion.path 
                      key={index}
                      initial={false}
                      animate={{ 
                        stroke: isCompleted ? "#2563eb" : "rgba(37, 99, 235, 0.1)",
                        strokeWidth: isCompleted ? 1.0 : 0.4,
                      }}
                      transition={{ duration: 0.2 }}
                      d={`M ${step.x} ${step.y} Q ${(step.x + next.x) / 2 + curve} ${(step.y + next.y) / 2 + curve} ${next.x} ${next.y}`}
                      fill="none"
                    />
                  );
                })}
              </svg>

              {steps.map((step) => {
                const isActive = step.id === activeStep.id;
                const isReached = step.id <= activeStep.id;
                
                return (
                  <motion.button
                    key={step.id}
                    onClick={() => handleStepClick(step)}
                    className="absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-trigger focus:outline-none"
                    style={{ left: `${step.x}%`, top: `${step.y}%` }}
                  >
                    <motion.div 
                      animate={{ 
                        backgroundColor: isActive ? "#2563eb" : (isReached ? "#3b82f6" : "#fff"),
                        scale: isActive ? 1.15 : 1,
                        rotate: isActive ? 12 : 0,
                        borderColor: isActive || isReached ? "#fff" : "rgba(37, 99, 235, 0.2)",
                      }}
                      className="w-9 h-9 md:w-14 md:h-14 rounded-xl md:rounded-2xl flex items-center justify-center border-2 transition-all duration-200 bg-white dark:bg-zinc-900 shadow-lg"
                    >
                      <span className={`text-base md:text-2xl ${isReached ? 'text-white' : 'text-zinc-400'}`}>
                        {step.icon}
                      </span>
                    </motion.div>
                    
                    {isActive && (
                      <motion.div 
                        layoutId="activeGlow"
                        className="absolute inset-0 rounded-xl md:rounded-2xl bg-blue-500/40 -z-10"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1.6, opacity: 0 }}
                        transition={{ repeat: Infinity, duration: 1.2 }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="w-full lg:w-[35%] p-8 md:p-14 flex flex-col justify-center bg-zinc-50/50 dark:bg-black/20 min-h-[350px] relative z-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col"
              >
                <div className="mb-6">
                  <span className="text-[10px] font-mono font-black text-blue-600 uppercase tracking-[0.3em] bg-blue-100 dark:bg-blue-900/30 px-3 py-1.5 rounded-full">
                     Log Node {activeStep.id.toString().padStart(2, '0')}
                  </span>
                </div>
                <h4 className="text-3xl md:text-4xl font-black tracking-tighter mb-4 leading-none uppercase text-zinc-900 dark:text-white italic">
                  {activeStep.label}
                </h4>
                <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium font-mono border-l-2 border-blue-600 pl-4 py-1">
                  {activeStep.details}
                </p>
                <div className="mt-8 flex items-center gap-3 opacity-30">
                  <div className="h-[1px] w-full bg-blue-600" />
                  <span className="text-[8px] whitespace-nowrap font-mono uppercase tracking-widest text-zinc-400">Ver. 2.0.4</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
