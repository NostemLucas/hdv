"use client"

import { useEffect, useRef, useState } from "react"

const technologies = [
  { name: "React", icon: "⚛️", color: "#61DAFB" },
  { name: "Next.js", icon: "▲", color: "#000000" },
  { name: "TypeScript", icon: "TS", color: "#3178C6" },
  { name: "Node.js", icon: "◉", color: "#339933" },
  { name: "Python", icon: "🐍", color: "#3776AB" },
  { name: "GraphQL", icon: "◈", color: "#E10098" },
  { name: "PostgreSQL", icon: "🐘", color: "#336791" },
  { name: "Redis", icon: "◆", color: "#DC382D" },
  { name: "Docker", icon: "🐳", color: "#2496ED" },
  { name: "Kubernetes", icon: "⎈", color: "#326CE5" },
  { name: "AWS", icon: "☁️", color: "#FF9900" },
  { name: "Supabase", icon: "⚡", color: "#3ECF8E" },
  { name: "Vue.js", icon: "V", color: "#42B883" },
  { name: "Angular", icon: "A", color: "#DD0031" },
  { name: "Tailwind", icon: "🎨", color: "#06B6D4" },
  { name: "MongoDB", icon: "🍃", color: "#47A248" },
  { name: "MySQL", icon: "🐬", color: "#4479A1" },
  { name: "NestJS", icon: "N", color: "#E0234E" },
  { name: "FastAPI", icon: "⚡", color: "#009688" },
  { name: "Django", icon: "D", color: "#092E20" },
  { name: "Git", icon: "📦", color: "#F05032" },
  { name: "GitHub", icon: "🐙", color: "#181717" },
  { name: "GitLab", icon: "🦊", color: "#FC6D26" },
  { name: "Azure", icon: "☁️", color: "#0078D4" },
  { name: "GCP", icon: "☁️", color: "#4285F4" },
  { name: "Terraform", icon: "T", color: "#7B42BC" },
  { name: "Vercel", icon: "▲", color: "#000000" },
]

const stats = [
  { label: "Proyectos", value: "50+" },
  { label: "Clientes", value: "25+" },
  { label: "Años", value: "3+" },
  { label: "Tecnologías", value: "25+" },
]

export default function TechnologiesSection() {
  const [mounted, setMounted] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredTech, setHoveredTech] = useState<number | null>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [currentSlide, setCurrentSlide] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)

  const techsPerSlide = 9

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % Math.ceil(technologies.length / techsPerSlide))
    }, 3000)
    return () => clearInterval(interval)
  }, [techsPerSlide, mounted])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width
        const y = (e.clientY - rect.top) / rect.height
        setMousePosition({ x, y })
      }
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section
      ref={sectionRef}
      id="tecnologias"
      className="relative overflow-hidden py-20 md:py-28 lg:py-32"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-[#0f2847] to-[#0a1628]">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(rgba(34, 211, 238, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 211, 238, 0.1) 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          />
        </div>

        <div
          className="absolute w-64 h-64 md:w-80 md:h-80 bg-cyan-500/10 rounded-full blur-3xl transition-all duration-1000 ease-out"
          style={{
            top: `${20 + mousePosition.y * 10}%`,
            left: `${20 + mousePosition.x * 10}%`,
          }}
        />
        <div
          className="absolute w-64 h-64 md:w-80 md:h-80 bg-orange-500/10 rounded-full blur-3xl transition-all duration-1000 ease-out"
          style={{
            bottom: `${20 + mousePosition.y * 10}%`,
            right: `${20 + mousePosition.x * 10}%`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-5 gap-6 md:gap-8 lg:gap-12 items-center">
          <div
            className={`lg:col-span-2 space-y-4 md:space-y-5 transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <div className="text-center lg:text-left">
              <span className="inline-flex items-center gap-2 text-cyan-400 text-xs font-semibold tracking-wider uppercase px-3 py-1.5 bg-cyan-500/10 rounded-full border border-cyan-500/30 mb-3">
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
                Stack Tecnológico
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 leading-tight">
                Tecnologías{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-600">
                  Modernas
                </span>
              </h2>
              <p className="text-gray-400 text-xs sm:text-sm md:text-base max-w-md mx-auto lg:mx-0">
                Frameworks y herramientas profesionales para desarrollo full-stack de alto nivel
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 md:gap-3">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="group relative bg-gradient-to-br from-[#0d1e35]/80 to-[#0a1628]/90 rounded-xl border border-cyan-500/20 p-4 md:p-5 hover:border-cyan-500/50 transition-all duration-300 hover:scale-105 cursor-pointer overflow-hidden"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                  <div className="relative z-10">
                    <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-cyan-400 mb-1 group-hover:scale-110 transition-transform">
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider">{stat.label}</div>
                  </div>

                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-cyan-400/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {["CI/CD", "DevOps", "Cloud", "Microservices"].map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-xs font-mono text-cyan-400/70 bg-cyan-500/5 border border-cyan-500/20 rounded-full hover:bg-cyan-500/10 hover:border-cyan-500/40 transition-all cursor-pointer"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div
            className={`lg:col-span-3 relative transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-orange-500/5 rounded-2xl blur-2xl" />

            <div className="relative bg-gradient-to-br from-[#0d1e35]/40 to-[#0a1628]/60 rounded-2xl border border-cyan-500/20 p-6 md:p-8 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg md:text-xl font-semibold text-white">Tecnologías</h3>
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                  <div
                    className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"
                    style={{ animationDelay: "0.5s" }}
                  />
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: "1s" }} />
                </div>
              </div>

              <div className="relative overflow-hidden min-h-[320px] md:min-h-[360px]">
                <div
                  className="transition-transform duration-500 ease-in-out"
                  style={{
                    transform: `translateX(-${currentSlide * 100}%)`,
                    display: "flex",
                  }}
                >
                  {Array.from({ length: Math.ceil(technologies.length / techsPerSlide) }).map((_, slideIndex) => (
                    <div key={slideIndex} className="w-full flex-shrink-0 grid grid-cols-3 gap-3 md:gap-4">
                      {technologies
                        .slice(slideIndex * techsPerSlide, (slideIndex + 1) * techsPerSlide)
                        .map((tech, index) => {
                          const globalIndex = slideIndex * techsPerSlide + index
                          return (
                            <div
                              key={tech.name}
                              className={`group relative bg-gradient-to-br from-[#1a3a5c]/30 to-[#0a1628]/50 rounded-lg border border-white/5 p-3 md:p-4 hover:border-cyan-500/40 transition-all duration-300 hover:-translate-y-1 cursor-pointer ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}
                              style={{ transitionDelay: `${index * 50}ms` }}
                              onMouseEnter={() => setHoveredTech(globalIndex)}
                              onMouseLeave={() => setHoveredTech(null)}
                            >
                              <div
                                className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity blur-lg -z-10"
                                style={{ background: `${tech.color}20` }}
                              />

                              <div className="flex flex-col items-center gap-2">
                                <div
                                  className="w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                                  style={{
                                    background:
                                      hoveredTech === globalIndex
                                        ? `linear-gradient(135deg, ${tech.color}30, ${tech.color}10)`
                                        : "linear-gradient(135deg, rgba(34, 211, 238, 0.05), transparent)",
                                    boxShadow: hoveredTech === globalIndex ? `0 0 15px ${tech.color}30` : "none",
                                  }}
                                >
                                  <span className="text-xl md:text-2xl">{tech.icon}</span>
                                </div>

                                <span className="text-xs text-gray-300 font-medium text-center group-hover:text-cyan-400 transition-colors leading-tight">
                                  {tech.name}
                                </span>
                              </div>

                              <div
                                className="absolute top-1 right-1 w-1 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                style={{ background: tech.color }}
                              />
                            </div>
                          )
                        })}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-center gap-2 mt-4">
                {Array.from({ length: Math.ceil(technologies.length / techsPerSlide) }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`transition-all duration-300 rounded-full ${
                      currentSlide === index ? "w-8 h-2 bg-orange-500" : "w-2 h-2 bg-cyan-500/30 hover:bg-cyan-500/50"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
