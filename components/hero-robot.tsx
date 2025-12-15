"use client"

import { useEffect, useState, useRef } from "react"

interface HeroRobotProps {
  mousePosition: { x: number; y: number }
}

// Pre-calculate line coordinates to avoid hydration issues
const DATA_STREAM_LINES = [0, 60, 120, 180, 240, 300].map((angle) => ({
  angle,
  x2: Number((250 + Math.cos((angle * Math.PI) / 180) * 200).toFixed(2)),
  y2: Number((250 + Math.sin((angle * Math.PI) / 180) * 200).toFixed(2)),
}))

export default function HeroRobot({ mousePosition }: HeroRobotProps) {
  const [blinkEye, setBlinkEye] = useState(false)
  const [energyLevel, setEnergyLevel] = useState(0)
  const [mounted, setMounted] = useState(false)
  const robotRef = useRef<SVGSVGElement>(null)
  const [particles] = useState(() =>
    Array.from({ length: 8 }, (_, i) => ({
      left: 30 + Math.random() * 40,
      top: 20 + Math.random() * 60,
      delay: i * 0.5,
      duration: 3 + Math.random() * 2,
    })),
  )

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlinkEye(true)
      setTimeout(() => setBlinkEye(false), 150)
    }, 4000)
    return () => clearInterval(blinkInterval)
  }, [])

  useEffect(() => {
    const energyInterval = setInterval(() => {
      setEnergyLevel((prev) => (prev + 1) % 100)
    }, 50)
    return () => clearInterval(energyInterval)
  }, [])

  // Calculate eye movement based on mouse position
  const eyeOffsetX = mousePosition.x * 3
  const eyeOffsetY = mousePosition.y * 2

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Background glow effects */}
      <div
        className="absolute w-96 h-96 bg-orange-500/20 rounded-full blur-3xl animate-pulse"
        style={{ animationDuration: "3s" }}
      />
      <div
        className="absolute w-72 h-72 bg-cyan-500/10 rounded-full blur-2xl animate-pulse"
        style={{ animationDuration: "4s", animationDelay: "1s" }}
      />

      {/* Holographic rings */}
      <div
        className="absolute w-[400px] h-[400px] rounded-full border border-cyan-500/20 animate-spin"
        style={{ animationDuration: "20s" }}
      />
      <div
        className="absolute w-[350px] h-[350px] rounded-full border border-orange-500/10 animate-spin"
        style={{ animationDuration: "25s", animationDirection: "reverse" }}
      />
      <div
        className="absolute w-[300px] h-[300px] rounded-full border border-cyan-500/10 animate-spin"
        style={{ animationDuration: "15s" }}
      />

      {/* Data streams */}
      <svg className="absolute w-[500px] h-[500px]" viewBox="0 0 500 500">
        <defs>
          <linearGradient id="dataGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(34, 211, 238, 0)" />
            <stop offset="50%" stopColor="rgba(34, 211, 238, 0.5)" />
            <stop offset="100%" stopColor="rgba(34, 211, 238, 0)" />
          </linearGradient>
        </defs>
        {DATA_STREAM_LINES.map((line, i) => (
          <line
            key={line.angle}
            x1="250"
            y1="250"
            x2={line.x2}
            y2={line.y2}
            stroke="url(#dataGradient)"
            strokeWidth="1"
            className="animate-data-flow"
            style={{ animationDelay: `${i * 0.5}s` }}
          />
        ))}
      </svg>

      {/* Main Robot SVG */}
      <svg
        ref={robotRef}
        viewBox="0 0 300 350"
        className="w-72 h-84 md:w-96 md:h-[420px] relative z-10 animate-robot-float"
        style={{
          filter: "drop-shadow(0 0 30px rgba(249, 115, 22, 0.4))",
        }}
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="heroBodyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="50%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#c2410c" />
          </linearGradient>
          <linearGradient id="heroFaceGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e3a5f" />
            <stop offset="100%" stopColor="#0f2847" />
          </linearGradient>
          <linearGradient id="heroShineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <filter id="heroGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="innerGlow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Antenna with signal waves */}
        <g className="animate-antenna-blink">
          <line x1="150" y1="25" x2="150" y2="50" stroke="#22d3ee" strokeWidth="6" strokeLinecap="round" />
          <circle cx="150" cy="18" r="10" fill="#22d3ee" filter="url(#heroGlow)" />
          {/* Signal waves */}
          <circle
            cx="150"
            cy="18"
            r="15"
            fill="none"
            stroke="rgba(34, 211, 238, 0.5)"
            strokeWidth="2"
            className="animate-pulse-ring"
          />
          <circle
            cx="150"
            cy="18"
            r="20"
            fill="none"
            stroke="rgba(34, 211, 238, 0.3)"
            strokeWidth="1"
            className="animate-pulse-ring"
            style={{ animationDelay: "0.5s" }}
          />
        </g>

        {/* Head */}
        <g>
          {/* Main head shape */}
          <rect
            x="60"
            y="55"
            width="180"
            height="140"
            rx="30"
            fill="url(#heroBodyGradient)"
            className="animate-energy-pulse"
          />

          {/* Head shine */}
          <rect x="65" y="60" width="80" height="40" rx="15" fill="url(#heroShineGradient)" />

          {/* Face screen with hologram effect */}
          <rect
            x="80"
            y="75"
            width="140"
            height="100"
            rx="15"
            fill="url(#heroFaceGradient)"
            className="animate-hologram"
          />

          {/* Screen scanline effect */}
          <rect
            x="80"
            y="75"
            width="140"
            height="2"
            fill="rgba(34, 211, 238, 0.1)"
            className="animate-scan-line"
            style={{ transform: "translateY(0)" }}
          />

          {/* Eyes container */}
          <g style={{ transform: `translate(${eyeOffsetX}px, ${eyeOffsetY}px)` }}>
            {/* Left eye */}
            <ellipse
              cx="115"
              cy="115"
              rx={blinkEye ? 15 : 15}
              ry={blinkEye ? 2 : 18}
              fill="#22d3ee"
              filter="url(#heroGlow)"
              className="transition-all duration-100"
            />
            {/* Left eye highlight */}
            {!blinkEye && (
              <>
                <circle cx="110" cy="110" r="5" fill="white" opacity="0.9" />
                <circle cx="118" cy="118" r="3" fill="white" opacity="0.5" />
              </>
            )}

            {/* Right eye */}
            <ellipse
              cx="185"
              cy="115"
              rx={blinkEye ? 15 : 15}
              ry={blinkEye ? 2 : 18}
              fill="#22d3ee"
              filter="url(#heroGlow)"
              className="transition-all duration-100"
            />
            {/* Right eye highlight */}
            {!blinkEye && (
              <>
                <circle cx="180" cy="110" r="5" fill="white" opacity="0.9" />
                <circle cx="188" cy="118" r="3" fill="white" opacity="0.5" />
              </>
            )}
          </g>

          {/* Mouth - animated */}
          <path
            d="M 120 150 Q 150 165 180 150"
            stroke="#22d3ee"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
            filter="url(#heroGlow)"
          />

          {/* Ear panels with lights */}
          <rect x="35" y="90" width="25" height="60" rx="8" fill="#ea580c" />
          <rect x="240" y="90" width="25" height="60" rx="8" fill="#ea580c" />

          {/* Ear lights */}
          {[100, 115, 130].map((y, i) => (
            <g key={y}>
              <circle
                cx="47"
                cy={y}
                r="5"
                fill="#22d3ee"
                className="animate-pulse"
                style={{ animationDelay: `${i * 0.3}s` }}
                filter="url(#heroGlow)"
              />
              <circle
                cx="253"
                cy={y}
                r="5"
                fill="#22d3ee"
                className="animate-pulse"
                style={{ animationDelay: `${i * 0.3 + 0.15}s` }}
                filter="url(#heroGlow)"
              />
            </g>
          ))}
        </g>

        {/* Neck */}
        <rect x="120" y="195" width="60" height="25" rx="5" fill="#c2410c" />

        {/* Body */}
        <g>
          {/* Main body */}
          <rect x="70" y="220" width="160" height="100" rx="20" fill="url(#heroBodyGradient)" />

          {/* Body shine */}
          <rect x="75" y="225" width="60" height="30" rx="10" fill="url(#heroShineGradient)" />

          {/* Chest panel */}
          <rect x="95" y="240" width="110" height="60" rx="10" fill="url(#heroFaceGradient)" />

          {/* Energy bars */}
          <g>
            <rect x="105" y="250" width="90" height="8" rx="4" fill="#0a1628" />
            <rect
              x="105"
              y="250"
              width={Math.min(90, energyLevel * 0.9)}
              height="8"
              rx="4"
              fill="#22d3ee"
              filter="url(#heroGlow)"
            />
          </g>

          {/* Status lights */}
          <g>
            <circle cx="120" cy="275" r="8" fill="#22d3ee" className="animate-pulse" filter="url(#heroGlow)" />
            <circle
              cx="150"
              cy="275"
              r="8"
              fill="#f97316"
              className="animate-pulse"
              style={{ animationDelay: "0.3s" }}
              filter="url(#heroGlow)"
            />
            <circle
              cx="180"
              cy="275"
              r="8"
              fill="#22d3ee"
              className="animate-pulse"
              style={{ animationDelay: "0.6s" }}
              filter="url(#heroGlow)"
            />
          </g>

          {/* Data display */}
          <text x="150" y="295" textAnchor="middle" fill="#22d3ee" fontSize="10" fontFamily="monospace">
            SYSTEM READY
          </text>
        </g>

        {/* Arms */}
        <g>
          {/* Left arm */}
          <rect x="35" y="230" width="35" height="70" rx="10" fill="#ea580c" />
          <rect x="40" y="300" width="25" height="30" rx="8" fill="#c2410c" />

          {/* Right arm */}
          <rect x="230" y="230" width="35" height="70" rx="10" fill="#ea580c" />
          <rect x="235" y="300" width="25" height="30" rx="8" fill="#c2410c" />
        </g>
      </svg>

      {/* Floating particles around robot */}
      {mounted &&
        particles.map((particle, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-cyan-400 animate-float"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`,
              opacity: 0.6,
            }}
          />
        ))}
    </div>
  )
}
