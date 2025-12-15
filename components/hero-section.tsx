"use client"

import { useEffect, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronDown } from "lucide-react"
import StarsBackground from "@/components/stars-background"
import HeroRobot from "@/components/hero-robot"

export default function HeroSection() {
  const [typedText, setTypedText] = useState("")
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [counters, setCounters] = useState({ projects: 0, clients: 0, satisfaction: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const sectionRef = useRef<HTMLElement>(null)

  const changingWords = [
    "soluciones cloud",
    "desarrollo web",
    "APIs escalables",
    "arquitectura tech",
    "sistemas enterprise",
    "DevOps avanzado",
  ]

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    const currentWord = changingWords[currentTextIndex]
    const typingSpeed = isDeleting ? 20 : 35
    const pauseTime = isDeleting ? 200 : 1200

    const timer = setTimeout(
      () => {
        if (!isDeleting && typedText === currentWord) {
          setTimeout(() => setIsDeleting(true), pauseTime)
        } else if (isDeleting && typedText === "") {
          setIsDeleting(false)
          setCurrentTextIndex((prev) => (prev + 1) % changingWords.length)
        } else {
          setTypedText((prev) => {
            if (isDeleting) {
              return currentWord.substring(0, prev.length - 1)
            } else {
              return currentWord.substring(0, prev.length + 1)
            }
          })
        }
      },
      isDeleting || typedText === currentWord ? pauseTime : typingSpeed,
    )

    return () => clearTimeout(timer)
  }, [typedText, isDeleting, currentTextIndex, changingWords])

  useEffect(() => {
    const duration = 2000
    const steps = 60
    const interval = duration / steps

    const animateCounter = (target: number, key: keyof typeof counters) => {
      let current = 0
      const increment = target / steps
      const timer = setInterval(() => {
        current += increment
        if (current >= target) {
          current = target
          clearInterval(timer)
        }
        setCounters((prev) => ({ ...prev, [key]: Math.floor(current) }))
      }, interval)
    }

    const timeout = setTimeout(() => {
      animateCounter(50, "projects")
      animateCounter(25, "clients")
      animateCounter(98, "satisfaction")
    }, 500)

    return () => clearTimeout(timeout)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        const x = (e.clientX - centerX) / rect.width
        const y = (e.clientY - centerY) / rect.height
        setMousePosition({ x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) })
      }
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden py-16 md:py-20 lg:py-24"
    >
      <StarsBackground />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a1628]/60 to-[#0a1628]" />

      {/* Subtle gradient orbs - Minimalist */}
      <div className="absolute top-1/4 -left-32 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 sm:px-8 md:px-12 lg:px-16 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div
              className={`max-w-4xl mx-auto lg:mx-0 text-center lg:text-left space-y-8 md:space-y-10 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              {/* Subtitle Badge */}
              <div className="flex justify-center lg:justify-start">
                <div className="inline-flex items-center gap-2 px-4 py-2 border border-cyan-500/20 rounded-md text-cyan-400 text-sm font-light tracking-wide">
                  <span className="relative w-1.5 h-1.5">
                    <span className="absolute inset-0 bg-cyan-400 rounded-full animate-ping opacity-75" />
                    <span className="relative block w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                  </span>
                  <span className="uppercase text-xs">Consultoría y Desarrollo de Software</span>
                </div>
              </div>

              {/* Main Title */}
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-white leading-tight">
                  Expertos en{" "}
                  <span className="inline-block bg-linear-to-r from-orange-400 via-orange-500 to-orange-600 bg-clip-text text-transparent min-h-[3.5rem] sm:min-h-[4rem] md:min-h-[4.5rem] lg:min-h-[4rem] xl:min-h-[4.5rem] align-top">
                    {typedText}
                    <span className="inline-block w-1 h-12 sm:h-14 md:h-16 lg:h-14 xl:h-16 bg-orange-500 ml-2 animate-blink align-middle" />
                  </span>
                </h1>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-lg sm:text-xl md:text-2xl lg:text-xl max-w-3xl mx-auto lg:mx-0 leading-relaxed font-light">
                Consultoría especializada en desarrollo de software empresarial.
                <br className="hidden sm:block" />
                Soluciones escalables, seguras y de alto rendimiento.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-medium px-8 py-6 text-base shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 transition-all duration-300 group">
                  Solicitar Consultoría
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  variant="outline"
                  className="border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/5 hover:border-cyan-400/50 px-8 py-6 text-base bg-transparent transition-all duration-300 font-medium"
                >
                  Nuestros Servicios
                </Button>
              </div>

              {/* Stats Row */}
              <div className="pt-8 md:pt-12">
                <div className="grid grid-cols-3 gap-8 md:gap-12 max-w-2xl mx-auto lg:mx-0">
                  {[
                    { value: counters.projects, suffix: "+", label: "Soluciones implementadas" },
                    { value: counters.clients, suffix: "+", label: "Empresas asesoradas" },
                    { value: counters.satisfaction, suffix: "%", label: "Índice de éxito" },
                  ].map((stat) => (
                    <div key={stat.label} className="group">
                      <div className="text-4xl md:text-5xl lg:text-4xl font-bold text-white mb-2 group-hover:text-orange-500 transition-colors">
                        {stat.value}
                        {stat.suffix}
                      </div>
                      <div className="text-gray-500 text-xs md:text-sm font-light uppercase tracking-wider">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Robot - Desktop Only */}
            <div className="hidden lg:flex relative h-[550px] items-center justify-center">
              <HeroRobot mousePosition={mousePosition} />
              {/* Enhanced glow for desktop */}
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 via-cyan-500/5 to-transparent rounded-full blur-3xl animate-pulse pointer-events-none" style={{ animationDuration: "4s" }} />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-1/4 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20">
        <span className="text-gray-500 text-xs">Descubre más</span>
        <div className="w-6 h-10 md:w-8 md:h-12 border-2 border-cyan-500/30 rounded-full flex justify-center pt-2 animate-bounce">
          <ChevronDown className="w-3 h-3 md:w-4 md:h-4 text-cyan-400" />
        </div>
      </div>
    </section>
  )
}
