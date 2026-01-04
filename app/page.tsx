"use client"
import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import emailjs from "@emailjs/browser"
import { 
  Instagram, Github, Mail, Smartphone, 
  Send, Moon, Sun, ExternalLink, ArrowUpRight, CheckCircle, Loader2 
} from "lucide-react"

// Font Awesome Imports
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faWhatsapp, faSnapchat } from "@fortawesome/free-brands-svg-icons"

// Import custom components
import Cursor from "../components/Cursor"
import Skeleton from "../components/Skeleton"
import AboutStats from "../components/AboutStats"
import Projects from "../components/Projects"
import Services from "../components/Services"
import Roadmap from "../components/Roadmap"
import TechMastery from "../components/TechMastery"

// Initialize EmailJS outside the component for better reliability
emailjs.init("VT1lduz3VqIJfZTIs");

export default function Home() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isLoading, setIsLoading] = useState(true)
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false)
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    // Hide system cursor on mount
    document.documentElement.style.cursor = 'none';
    document.body.style.cursor = 'none';

    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark')
      setTheme('dark')
    }
    
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => {
      window.removeEventListener("scroll", handleScroll)
      clearTimeout(timer)
    }
  }, [])

  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSending(true);

    // Map the form data to the template variables
    const formData = new FormData(formRef.current);
    const templateParams = {
      from_name: formData.get('from_name'),
      reply_to: formData.get('reply_to'),
      message: formData.get('message'),
    };

    try {
      const result = await emailjs.send(
        'service_r5hg8sn', 
        'template_9p3ko0c', 
        templateParams,
        'VT1lduz3VqIJfZTIs' 
      );

      if (result.status === 200) {
        setIsSent(true);
        formRef.current.reset();
        setTimeout(() => setIsSent(false), 5000);
      }
    } catch (error: any) {
      console.error("Detailed Email Error:", error);
      alert("Error: " + (error?.text || "Please check your Template ID and Public Key in EmailJS."));
    } finally {
      setIsSending(false);
    }
  };

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
    setTheme(newTheme)
  }

  const navLinks = [
    { name: "Journey", href: "#roadmap" },
    { name: "Tech", href: "#tech" },
    { name: "Arsenal", href: "#projects" },
    { name: "Services", href: "#services" },
    { name: "Signal", href: "#contact" },
  ]

const socialLinks = [
  { 
    name: "X", 
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
      </svg>
    ), 
    url: "https://x.com/spaceshipoi", 
    color: "hover:bg-black" // X branding is usually black
  },
  { name: "Instagram", icon: <Instagram size={22} strokeWidth={1.5} />, url: "https://www.instagram.com/__lis_a.a.h/", color: "hover:bg-blue-600" },
  { name: "WhatsApp", icon: <FontAwesomeIcon icon={faWhatsapp} className="text-[22px]" />, url: "https://wa.me/250791890953", color: "hover:bg-blue-600" },
  { name: "Snapchat", icon: <FontAwesomeIcon icon={faSnapchat} className="text-[20px]" />, url: "https://www.snapchat.com/add/louang_e", color: "hover:bg-blue-600" },
  { name: "GitHub", icon: <Github size={22} strokeWidth={1.5} />, url: "https://github.com/louangeliza", color: "hover:bg-blue-600" }
]
  const cvUrl = "https://www.canva.com/design/DAFoco167lw/Tdw5Z2F0IhtRlWJ5AEKgnw/view";

  if (isLoading) return <Skeleton />;

  return (
    <AnimatePresence>
      <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full overflow-x-hidden bg-white dark:bg-[#020617] text-zinc-900 dark:text-zinc-100 transition-colors duration-500">
        <Cursor />
        
        <nav className={`fixed top-0 w-full z-[100] transition-all duration-300 px-6 ${isScrolled ? "py-4 bg-white/80 dark:bg-[#020617]/80 backdrop-blur-md border-b border-zinc-200 dark:border-white/5" : "py-8 bg-transparent"}`}>
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <span className="text-2xl font-black tracking-tighter text-blue-600">LM.</span>
            <div className="flex items-center gap-4 md:gap-8">
              <div className="hidden md:flex items-center gap-8">
                {navLinks.map((link) => (
                  <a key={link.name} href={link.href} className="text-xs font-bold uppercase tracking-widest hover:text-blue-600 transition-colors cursor-trigger">{link.name}</a>
                ))}
              </div>
              <button onClick={toggleTheme} className="p-2 rounded-full border border-zinc-200 dark:border-white/10 hover:bg-zinc-100 dark:hover:bg-white/5 transition-all text-blue-600 cursor-trigger">
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </div>
        </nav>

        <section className="h-screen w-full flex flex-col justify-center items-center px-6 relative">
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none">
            <h2 className="text-[25vw] font-black uppercase text-zinc-900 dark:text-white">Liza</h2>
          </div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl w-full flex flex-col items-center text-center z-10">
            <p className="text-zinc-400 dark:text-zinc-500 font-mono text-sm tracking-[0.4em] uppercase mb-4">Liza Louange Mbabazi</p>
            <h1 className="text-7xl md:text-[11vw] font-black tracking-tighter leading-[0.8] mb-6 uppercase">SOFTWARE <br /> <span className="text-blue-600">ENGINEER.</span></h1>
            <p className="text-blue-600 font-bold tracking-[0.3em] uppercase text-xs md:text-sm mb-12">Full-Stack Web & Mobile Architect</p>
            <div className="flex flex-wrap justify-center gap-6">
              <button onClick={() => document.getElementById('roadmap')?.scrollIntoView({ behavior: 'smooth' })} className="cursor-trigger px-10 py-4 bg-blue-600 text-white rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 active:scale-95">Start Experience</button>
              <a href={cvUrl} target="_blank" className="cursor-trigger px-10 py-4 border-2 border-zinc-200 dark:border-white/10 rounded-full font-bold text-lg hover:border-blue-600 hover:text-blue-600 transition-all flex items-center gap-2 group">View My CV <ExternalLink size={20} /></a>
            </div>
          </motion.div>
        </section>

        <div id="roadmap"><Roadmap /></div>
        <div id="tech"><TechMastery /></div>
        <AboutStats />
        <div id="projects"><Projects /></div>
        <div id="services"><Services /></div>

        <section id="contact" className="py-32 px-6 max-w-6xl mx-auto border-t border-zinc-200 dark:border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div className="flex flex-col justify-center text-center lg:text-left">
              <h2 className="text-sm font-bold tracking-[0.3em] text-blue-600 uppercase mb-4">Neural Link</h2>
              <h3 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 uppercase text-zinc-900 dark:text-white">Connect.</h3>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-12">
                {socialLinks.map((link) => (
                  <motion.a key={link.name} href={link.url} target="_blank" whileHover={{ y: -5, scale: 1.1 }} className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 transition-all duration-300 ${link.color} hover:text-white shadow-sm group cursor-trigger`}>
                    <span className="text-zinc-600 dark:text-zinc-400 group-hover:text-white transition-colors">{link.icon}</span>
                  </motion.a>
                ))}
              </div>
              <div className="space-y-6 text-center lg:text-left">
                <div className="text-2xl font-bold flex items-center gap-3 justify-center lg:justify-start">
                  <Smartphone size={24} className="text-blue-600" /> +250 791 890 953
                </div>
                <a href="mailto:mbabazilouangeliza@gmail.com" className="text-zinc-500 font-mono text-sm hover:text-blue-600 block transition-colors cursor-trigger">mbabazilouangeliza@gmail.com</a>
              </div>
            </div>

            <div className="p-10 rounded-[2.5rem] bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 shadow-2xl">
              <h4 className="text-2xl font-bold mb-8 uppercase tracking-tighter">Send a Message</h4>
              <form ref={formRef} onSubmit={handleSendEmail} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <input name="from_name" type="text" placeholder="Name" required className="w-full p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 focus:border-blue-500 outline-none transition-all dark:placeholder:text-zinc-600" />
                  <input name="reply_to" type="email" placeholder="Email" required className="w-full p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 focus:border-blue-500 outline-none transition-all dark:placeholder:text-zinc-600" />
                </div>
                <textarea name="message" placeholder="Message" rows={5} required className="w-full p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 focus:border-blue-500 outline-none transition-all resize-none dark:placeholder:text-zinc-600"></textarea>
                <button type="submit" disabled={isSending || isSent} className={`w-full py-5 font-bold rounded-2xl transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-xs cursor-trigger ${isSent ? "bg-green-500 text-white" : "bg-blue-600 hover:bg-blue-700 text-white"}`}>
                  {isSending ? <>Sending... <Loader2 className="animate-spin" size={18} /></> : isSent ? <>Sent Successfully! <CheckCircle size={18} /></> : <>Send Message <Send size={18} /></>}
                </button>
              </form>
            </div>
          </div>
        </section>

<footer className="bg-zinc-50 dark:bg-[#01040f] pt-24 pb-12 px-6 border-t border-zinc-100 dark:border-white/5">
  <div className="max-w-7xl mx-auto">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 text-center md:text-left">
      <div className="md:col-span-2">
        <span className="text-2xl font-black tracking-tighter text-blue-600 mb-6 block uppercase italic">LM.</span>
        <p className="text-zinc-500 dark:text-zinc-400 max-w-xs mx-auto md:mx-0 leading-relaxed text-sm italic">
          Architecting clean code and modern experiences from Kigali, Rwanda. Dedicated to building high-performance, aesthetic web solutions.
        </p>
      </div>
      
      <div>
        <h5 className="font-bold text-xs uppercase tracking-widest text-zinc-400 mb-6">Navigation</h5>
        <ul className="space-y-4 font-medium text-sm">
          <li><a href="#" className="hover:text-blue-600 transition-colors cursor-trigger">Home</a></li>
          <li><a href="#roadmap" className="hover:text-blue-600 transition-colors cursor-trigger">Journey</a></li>
          <li><a href="#tech" className="hover:text-blue-600 transition-colors cursor-trigger">Tech Mastery</a></li>
          <li><a href="#projects" className="hover:text-blue-600 transition-colors cursor-trigger">Arsenal</a></li>
          <li><a href="#services" className="hover:text-blue-600 transition-colors cursor-trigger">Services</a></li>
          <li><a href="#contact" className="hover:text-blue-600 transition-colors cursor-trigger">Signal</a></li>
        </ul>
      </div>

      <div>
        <h5 className="font-bold text-xs uppercase tracking-widest text-zinc-400 mb-6">Connect</h5>
        <ul className="space-y-4 font-medium text-sm text-zinc-500">
          <li><a href="https://x.com/spaceshipoi" target="_blank" className="hover:text-blue-600 transition-colors cursor-trigger">X / Twitter</a></li>
          <li><a href="https://github.com/louangeliza" target="_blank" className="hover:text-blue-600 transition-colors cursor-trigger">GitHub</a></li>
          <li><a href="https://www.instagram.com/__lis_a.a.h/" target="_blank" className="hover:text-blue-600 transition-colors cursor-trigger">Instagram</a></li>
          <li><a href="mailto:mbabazilouangeliza@gmail.com" className="hover:text-blue-600 transition-colors cursor-trigger">Email</a></li>
          <li><span className="text-zinc-400">+250 791 890 953</span></li>
        </ul>
      </div>
    </div>

    {/* Bottom Bar: Centered Content Only */}
    <div className="pt-8 border-t border-zinc-200 dark:border-white/5 flex justify-center">
      <p className="text-zinc-500 text-[10px] font-mono uppercase tracking-[0.5em] text-center">
        © 2026 Crafted by Louange — All Rights Reserved
      </p>
    </div>
  </div>
</footer>
      </motion.main>
    </AnimatePresence>
  )
}
