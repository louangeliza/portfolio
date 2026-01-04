"use client"
import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export default function Cursor() {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 })
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    // Check if the device is mobile/touch
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || navigator.maxTouchPoints > 0)
    }
    
    checkMobile()
    window.addEventListener("resize", checkMobile)

    const mouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
      if (!isVisible) setIsVisible(true)
    }
    
    const checkHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const isTrigger = target.closest('.cursor-trigger') || 
                       target.closest('a') || 
                       target.closest('button')
      setIsHovering(!!isTrigger)
    }

    window.addEventListener("mousemove", mouseMove)
    window.addEventListener("mouseover", checkHover)
    document.addEventListener("mouseleave", () => setIsVisible(false))
    document.addEventListener("mouseenter", () => setIsVisible(true))

    return () => {
      window.removeEventListener("resize", checkMobile)
      window.removeEventListener("mousemove", mouseMove)
      window.removeEventListener("mouseover", checkHover)
    }
  }, [isVisible])

  // If mobile or not visible, don't render anything
  if (isMobile || !isVisible) return null

  // Inside components/Cursor.tsx

const syncTransition = {
  type: "spring" as const, // The "as const" tells TypeScript this is exactly "spring", not just any string
  stiffness: 100, // or your specific value
  damping: 20,    // or your specific value
  mass: 1,        // or your specific value
};

  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9999] overflow-hidden">
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border border-blue-600 rounded-full"
        animate={{
          x: mousePos.x - 16,
          y: mousePos.y - 16,
          scale: isHovering ? 1.8 : 1,
          backgroundColor: isHovering ? "rgba(37, 99, 235, 0.15)" : "rgba(37, 99, 235, 0)",
        }}
        transition={syncTransition}
      />
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-blue-600 rounded-full"
        animate={{
          x: mousePos.x - 3,
          y: mousePos.y - 3,
          scale: isHovering ? 0 : 1,
        }}
        transition={syncTransition}
      />
    </div>
  )
}
