"use client"

import { useRef, useEffect, useState, type ReactNode } from "react"

interface AnimatedCardProps {
  children: ReactNode
  index: number
  className?: string
}

export default function AnimatedCard({ children, index, className = "" }: AnimatedCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setIsVisible(true), index * 100)
          }
        })
      },
      { threshold: 0.2 },
    )

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => observer.disconnect()
  }, [index])

  return (
    <div
      ref={cardRef}
      className={`relative transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
        style={{ borderRadius: "inherit" }}
      >
        <defs>
          <linearGradient id={`borderGradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <rect
          x="1"
          y="1"
          width="calc(100% - 2px)"
          height="calc(100% - 2px)"
          rx="12"
          fill="none"
          stroke={`url(#borderGradient-${index})`}
          strokeWidth="2"
          strokeDasharray="1000"
          strokeDashoffset={isHovered ? 0 : 1000}
          style={{ transition: "stroke-dashoffset 0.3s ease-out" }}
        />
      </svg>

      {/* Card content */}
      <div
        className={`relative bg-[#0f2847]/50 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-6 h-full transition-all duration-300 ${isHovered ? "border-transparent -translate-y-2 shadow-lg shadow-orange-500/10" : ""}`}
      >
        {/* Hover background glow */}
        <div
          className={`absolute inset-0 bg-gradient-to-br from-orange-500/5 to-cyan-500/5 rounded-xl transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`}
        />

        {/* Content */}
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  )
}
