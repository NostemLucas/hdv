"use client"

import { useEffect, useState, useRef } from "react"

interface Star {
  id: number
  x: number
  y: number
  size: number
  opacity: number
  duration: number
  delay: number
}

interface ShootingStar {
  id: number
  x: number
  y: number
  delay: number
}

export default function StarsBackground() {
  const [mounted, setMounted] = useState(false)
  const [stars, setStars] = useState<Star[]>([])
  const [shootingStars, setShootingStars] = useState<ShootingStar[]>([])
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)

    // Generate static stars - más visibles y variadas
    const generatedStars: Star[] = Array.from({ length: 200 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 0.8,
      opacity: Math.random() * 0.8 + 0.4,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 5,
    }))
    setStars(generatedStars)

    // Generate shooting stars - Más sutiles
    const generatedShootingStars: ShootingStar[] = Array.from({ length: 3 }, (_, i) => ({
      id: i,
      x: Math.random() * 80,
      y: Math.random() * 40,
      delay: Math.random() * 20 + i * 8,
    }))
    setShootingStars(generatedShootingStars)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width - 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5
        setMousePosition({ x: x * 20, y: y * 20 })
      }
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  if (!mounted) {
    return <div ref={containerRef} className="absolute inset-0 overflow-hidden" />
  }

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      {/* Parallax star layers - Más visibles y profesionales */}
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{ transform: `translate(${mousePosition.x * 0.3}px, ${mousePosition.y * 0.3}px)` }}
      >
        {stars.slice(0, 70).map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white/90 animate-pulse"
            style={{
              top: `${star.y}%`,
              left: `${star.x}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity * 0.6,
              animationDuration: `${star.duration}s`,
              animationDelay: `${star.delay}s`,
              boxShadow: "0 0 2px rgba(255, 255, 255, 0.8)",
            }}
          />
        ))}
      </div>

      <div
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{ transform: `translate(${mousePosition.x * 0.6}px, ${mousePosition.y * 0.6}px)` }}
      >
        {stars.slice(70, 140).map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white animate-pulse"
            style={{
              top: `${star.y}%`,
              left: `${star.x}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity * 0.75,
              animationDuration: `${star.duration}s`,
              animationDelay: `${star.delay}s`,
              boxShadow: "0 0 3px rgba(255, 255, 255, 0.9)",
            }}
          />
        ))}
      </div>

      <div
        className="absolute inset-0 transition-transform duration-200 ease-out"
        style={{ transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)` }}
      >
        {stars.slice(140).map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full animate-pulse"
            style={{
              top: `${star.y}%`,
              left: `${star.x}%`,
              width: `${star.size + 0.5}px`,
              height: `${star.size + 0.5}px`,
              opacity: star.opacity,
              animationDuration: `${star.duration}s`,
              animationDelay: `${star.delay}s`,
              background: star.id % 4 === 0 ? "#22d3ee" : "#ffffff",
              boxShadow:
                star.id % 4 === 0
                  ? "0 0 8px rgba(34, 211, 238, 0.8), 0 0 4px rgba(34, 211, 238, 0.6)"
                  : "0 0 4px rgba(255, 255, 255, 1)",
            }}
          />
        ))}
      </div>

      {/* Shooting stars */}
      {shootingStars.map((star) => (
        <div
          key={`shooting-${star.id}`}
          className="absolute shooting-star"
          style={{
            top: `${star.y}%`,
            left: `${star.x + 50}%`,
            animationDelay: `${star.delay}s`,
          }}
        >
          <div className="w-1 h-1 bg-white rounded-full relative">
            <div className="absolute top-0 left-0 w-24 h-px bg-gradient-to-l from-transparent via-white/50 to-white" />
          </div>
        </div>
      ))}

      {/* Nebula effect - Más sutil */}
      <div
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/[0.03] rounded-full blur-3xl animate-pulse"
        style={{ animationDuration: "12s" }}
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-[450px] h-[450px] bg-orange-500/[0.02] rounded-full blur-3xl animate-pulse"
        style={{ animationDuration: "15s" }}
      />
    </div>
  )
}
