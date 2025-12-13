"use client"

import { useEffect, useState } from "react"

interface RobotLogoProps {
  size?: "sm" | "md" | "lg"
  animated?: boolean
  className?: string
}

export default function RobotLogo({ size = "md", animated = true, className = "" }: RobotLogoProps) {
  const [blinkEye, setBlinkEye] = useState(false)

  useEffect(() => {
    if (!animated) return
    const interval = setInterval(() => {
      setBlinkEye(true)
      setTimeout(() => setBlinkEye(false), 150)
    }, 3000)
    return () => clearInterval(interval)
  }, [animated])

  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-16 h-16",
  }

  return (
    <div className={`relative ${sizeClasses[size]} ${className}`}>
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Glow filter */}
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
          <linearGradient id="faceGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e3a5f" />
            <stop offset="100%" stopColor="#0f2847" />
          </linearGradient>
        </defs>

        {/* Antenna */}
        <line x1="50" y1="12" x2="50" y2="22" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" />
        <circle
          cx="50"
          cy="8"
          r="5"
          fill="#22d3ee"
          className={animated ? "animate-antenna-blink" : ""}
          filter="url(#glow)"
        />

        {/* Head/Body - rounded square */}
        <rect x="20" y="25" width="60" height="55" rx="12" fill="url(#bodyGradient)" />

        {/* Face screen */}
        <rect x="28" y="33" width="44" height="35" rx="6" fill="url(#faceGradient)" />

        {/* Eyes */}
        <g className={animated ? "animate-eye-glow" : ""}>
          <ellipse
            cx="38"
            cy="48"
            rx={blinkEye ? 5 : 5}
            ry={blinkEye ? 1 : 6}
            fill="#22d3ee"
            className="transition-all duration-100"
          />
          <ellipse
            cx="62"
            cy="48"
            rx={blinkEye ? 5 : 5}
            ry={blinkEye ? 1 : 6}
            fill="#22d3ee"
            className="transition-all duration-100"
          />
          {/* Eye highlights */}
          {!blinkEye && (
            <>
              <circle cx="36" cy="46" r="2" fill="white" opacity="0.8" />
              <circle cx="60" cy="46" r="2" fill="white" opacity="0.8" />
            </>
          )}
        </g>

        {/* Mouth - animated smile */}
        <path
          d="M 40 58 Q 50 64 60 58"
          stroke="#22d3ee"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          filter="url(#glow)"
        />

        {/* Ear panels */}
        <rect x="12" y="40" width="8" height="20" rx="3" fill="#ea580c" />
        <rect x="80" y="40" width="8" height="20" rx="3" fill="#ea580c" />

        {/* Ear lights */}
        <circle cx="16" cy="46" r="2" fill="#22d3ee" className={animated ? "animate-pulse" : ""} />
        <circle
          cx="84"
          cy="46"
          r="2"
          fill="#22d3ee"
          className={animated ? "animate-pulse" : ""}
          style={{ animationDelay: "0.5s" }}
        />
        <circle
          cx="16"
          cy="54"
          r="2"
          fill="#22d3ee"
          className={animated ? "animate-pulse" : ""}
          style={{ animationDelay: "1s" }}
        />
        <circle
          cx="84"
          cy="54"
          r="2"
          fill="#22d3ee"
          className={animated ? "animate-pulse" : ""}
          style={{ animationDelay: "1.5s" }}
        />

        {/* Chest detail */}
        <rect x="35" y="82" width="30" height="8" rx="2" fill="#0f2847" />
        <rect x="40" y="84" width="6" height="4" rx="1" fill="#22d3ee" className={animated ? "animate-pulse" : ""} />
        <rect
          x="48"
          y="84"
          width="6"
          height="4"
          rx="1"
          fill="#f97316"
          className={animated ? "animate-pulse" : ""}
          style={{ animationDelay: "0.3s" }}
        />
        <rect
          x="56"
          y="84"
          width="6"
          height="4"
          rx="1"
          fill="#22d3ee"
          className={animated ? "animate-pulse" : ""}
          style={{ animationDelay: "0.6s" }}
        />
      </svg>
    </div>
  )
}
