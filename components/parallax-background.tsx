"use client"

import { useEffect, useRef, useState } from "react"
import { Rocket, Cpu, Code, Zap, Database, Cloud } from "lucide-react"

interface FloatingElement {
  id: number
  Icon: typeof Rocket
  x: number
  y: number
  size: number
  speed: number
  color: string
}

export default function ParallaxBackground() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scrollY, setScrollY] = useState(0)
  const [elements] = useState<FloatingElement[]>([
    { id: 1, Icon: Rocket, x: 10, y: 20, size: 40, speed: 0.3, color: "text-cyan-400/20" },
    { id: 2, Icon: Cpu, x: 85, y: 15, size: 35, speed: 0.5, color: "text-orange-400/20" },
    { id: 3, Icon: Code, x: 20, y: 60, size: 30, speed: 0.4, color: "text-cyan-400/15" },
    { id: 4, Icon: Zap, x: 75, y: 70, size: 32, speed: 0.6, color: "text-orange-400/15" },
    { id: 5, Icon: Database, x: 50, y: 40, size: 28, speed: 0.35, color: "text-cyan-400/20" },
    { id: 6, Icon: Cloud, x: 90, y: 50, size: 38, speed: 0.45, color: "text-orange-400/20" },
  ])

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Floating tech icons with parallax */}
      {elements.map((element) => (
        <div
          key={element.id}
          className="absolute transition-transform duration-100 ease-out"
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
            transform: `translateY(${scrollY * element.speed}px) rotate(${scrollY * 0.05}deg)`,
          }}
        >
          <element.Icon
            className={`${element.color} animate-float`}
            style={{
              width: `${element.size}px`,
              height: `${element.size}px`,
              animationDelay: `${element.id * 0.5}s`,
              animationDuration: `${6 + element.id}s`,
            }}
          />
        </div>
      ))}

      {/* Parallax grid lines */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          transform: `translateY(${scrollY * 0.2}px)`,
          backgroundImage: `
            linear-gradient(rgba(34, 211, 238, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 211, 238, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Animated gradient orbs */}
      <div
        className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
        style={{
          transform: `translate(${scrollY * 0.15}px, ${scrollY * 0.1}px)`,
        }}
      />
      <div
        className="absolute top-2/3 -right-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"
        style={{
          transform: `translate(${-scrollY * 0.15}px, ${scrollY * 0.1}px)`,
        }}
      />
    </div>
  )
}
