"use client"

import { useEffect, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, ChevronDown } from "lucide-react"
import StarsBackground from "@/components/stars-background"
import HeroRobot from "@/components/hero-robot"

export default function HeroSection() {
  const [typedText, setTypedText] = useState("")
  const [counters, setCounters] = useState({ projects: 0, clients: 0, satisfaction: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const sectionRef = useRef<HTMLElement>(null)

  const fullText = "Navegando el Futuro del Software"

  useEffect(() => {
    setIsVisible(true)
    let index = 0
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index))
        index++
      } else {
        clearInterval(interval)
      }
    }, 50)
    return () => clearInterval(interval)
  }, [])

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
      animateCounter(150, "projects")
      animateCounter(50, "clients")
      animateCounter(99, "satisfaction")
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
      className="relative min-h-screen flex items-center overflow-hidden py-20 md:py-24"
    >
      <StarsBackground />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a1628]/50 to-[#0a1628]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/80 via-transparent to-[#0a1628]/80" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-cyan-500/0 via-cyan-500/30 to-cyan-500/0 animate-light-beam" />
        <div
          className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-orange-500/0 via-orange-500/20 to-orange-500/0 animate-light-beam"
          style={{ animationDelay: "1.5s" }}
        />
        <div
          className="absolute top-0 left-2/3 w-px h-full bg-gradient-to-b from-cyan-500/0 via-cyan-500/20 to-cyan-500/0 animate-light-beam"
          style={{ animationDelay: "3s" }}
        />
      </div>

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
            linear-gradient(rgba(34, 211, 238, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 211, 238, 0.1) 1px, transparent 1px)
          `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="absolute top-1/4 left-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-glow" />
      <div
        className="absolute bottom-1/4 right-10 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl animate-pulse-glow"
        style={{ animationDelay: "2s" }}
      />

      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center max-w-7xl mx-auto">
          {/* Content */}
          <div
            className={`space-y-4 md:space-y-6 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-400 text-xs md:text-sm group hover:bg-cyan-500/20 transition-all cursor-pointer backdrop-blur-sm">
              <span className="relative w-2 h-2">
                <span className="absolute inset-0 bg-cyan-400 rounded-full animate-ping" />
                <span className="relative block w-2 h-2 bg-cyan-400 rounded-full" />
              </span>
              <Sparkles className="w-3 h-3 md:w-4 md:h-4 animate-pulse" />
              <span className="hidden sm:inline">Sistema Online - Listo para Despegar</span>
              <span className="sm:hidden">Sistema Online</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] sm:leading-tight">
              <span className="block">
                {typedText.split(" ").map((word, i) => (
                  <span
                    key={i}
                    className={`inline-block mr-2 md:mr-3 ${word === "Futuro" ? "bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 bg-clip-text text-transparent animate-gradient-text" : "text-white"}`}
                  >
                    {word}
                  </span>
                ))}
                <span className="inline-block w-0.5 md:w-1 h-8 sm:h-10 md:h-12 lg:h-14 bg-orange-500 ml-1 animate-blink align-middle" />
              </span>
            </h1>

            <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed">
              Somos tu nave nodriza en el universo del desarrollo de software. Te ayudamos a navegar por las
              complejidades del desarrollo de sistemas y mantenimiento con soluciones innovadoras.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-2">
              <Button className="magnetic-button bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold px-6 md:px-8 py-5 md:py-6 text-sm md:text-base shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-105 transition-all duration-300 group animate-glow-pulse w-full sm:w-auto">
                Comenzar mi Misión
                <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-2 transition-transform" />
              </Button>
              <Button
                variant="outline"
                className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 px-6 md:px-8 py-5 md:py-6 text-sm md:text-base bg-transparent hover:scale-105 transition-all duration-300 relative overflow-hidden group w-full sm:w-auto"
              >
                <span className="relative z-10">Ver Servicios</span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-cyan-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              </Button>
            </div>

            <div className="flex flex-wrap gap-6 md:gap-8 lg:gap-10 pt-4 justify-center sm:justify-start">
              {[
                { value: counters.projects, suffix: "+", label: "Proyectos" },
                { value: counters.clients, suffix: "+", label: "Clientes" },
                { value: counters.satisfaction, suffix: "%", label: "Satisfacción" },
              ].map((stat) => (
                <div key={stat.label} className="text-center group cursor-pointer">
                  <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-orange-500 group-hover:scale-110 transition-transform">
                    {stat.value}
                    {stat.suffix}
                  </div>
                  <div className="text-gray-500 text-xs md:text-sm group-hover:text-cyan-400 transition-colors">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-[300px] sm:h-[350px] md:h-[450px] lg:h-[550px] flex items-center justify-center">
            <HeroRobot mousePosition={mousePosition} />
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
