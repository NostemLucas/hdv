"use client"

import { useEffect, useRef, useState } from "react"
import { Target, Users, Award, Zap, Bot, Rocket } from "lucide-react"

const features = [
  { icon: Target, label: "Enfoque en Resultados", color: "text-orange-500" },
  { icon: Users, label: "Equipo Senior", color: "text-cyan-400" },
  { icon: Award, label: "Código de Calidad", color: "text-orange-500" },
  { icon: Zap, label: "Metodología Ágil", color: "text-cyan-400" },
]

const teamMembers = [
  { name: "CEO", role: "Senior Dev" },
  { name: "CTO", role: "Ingeniero Jefe" },
  { name: "Lead Dev", role: "Desarrollador" },
]

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null)
  const [circuitProgress, setCircuitProgress] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    let start: number | null = null
    const duration = 2000

    const animate = (timestamp: number) => {
      if (!start) start = timestamp
      const elapsed = timestamp - start
      const progress = Math.min(elapsed / duration, 1)

      setCircuitProgress(progress)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isVisible])

  return (
    <section
      ref={sectionRef}
      id="nosotros"
      className="relative overflow-hidden py-20 md:py-28 lg:py-32"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-[#0f2847] to-[#0a1628]" />

      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(34, 211, 238, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 211, 238, 0.1) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/3 w-px h-full bg-gradient-to-b from-cyan-500/0 via-cyan-500/20 to-cyan-500/0 animate-light-beam" />
        <div
          className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-orange-500/0 via-orange-500/15 to-orange-500/0 animate-light-beam"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl animate-pulse-slow" />
      <div
        className="absolute bottom-20 left-10 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl animate-pulse-slow"
        style={{ animationDelay: "2s" }}
      />

      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-5 gap-6 md:gap-8 lg:gap-12 items-center max-w-7xl mx-auto">
          <div
            className={`lg:col-span-2 relative transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <div className="relative bg-gradient-to-br from-[#0f2847] to-[#0a1628] rounded-2xl border border-cyan-500/20 p-5 md:p-6 overflow-hidden group hover:border-cyan-500/40 transition-colors">
              <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 400 400">
                <path
                  d="M0,200 L100,200 L100,100 L200,100"
                  stroke="rgba(34, 211, 238, 0.6)"
                  fill="none"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="400"
                  strokeDashoffset={400 - circuitProgress * 400}
                  style={{ transition: "stroke-dashoffset 0.05s linear" }}
                />
                <path
                  d="M200,100 L200,200 L300,200 L300,300 L400,300"
                  stroke="rgba(249, 115, 22, 0.6)"
                  fill="none"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="500"
                  strokeDashoffset={500 - Math.max(0, (circuitProgress - 0.3) / 0.7) * 500}
                  style={{ transition: "stroke-dashoffset 0.05s linear" }}
                />
                <path
                  d="M0,300 L150,300 L150,350 L250,350"
                  stroke="rgba(34, 211, 238, 0.4)"
                  fill="none"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="350"
                  strokeDashoffset={350 - Math.max(0, (circuitProgress - 0.5) / 0.5) * 350}
                  style={{ transition: "stroke-dashoffset 0.05s linear" }}
                />

                {[
                  { cx: 100, cy: 200, delay: 0.15 },
                  { cx: 100, cy: 100, delay: 0.35 },
                  { cx: 200, cy: 100, delay: 0.5 },
                  { cx: 200, cy: 200, delay: 0.6 },
                  { cx: 300, cy: 200, delay: 0.75 },
                  { cx: 300, cy: 300, delay: 0.9 },
                ].map((node, i) => (
                  <circle
                    key={i}
                    cx={node.cx}
                    cy={node.cy}
                    r="6"
                    fill={i < 3 ? "rgba(34, 211, 238, 0.8)" : "rgba(249, 115, 22, 0.8)"}
                    opacity={circuitProgress > node.delay ? 1 : 0}
                    style={{ transition: "opacity 0.3s ease" }}
                  />
                ))}
              </svg>

              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                  className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"
                  style={{
                    top: `${(circuitProgress * 100) % 100}%`,
                    opacity: isVisible ? 0.6 : 0,
                    transition: "opacity 0.3s ease",
                  }}
                />
              </div>

              <div className="relative z-10 flex justify-center">
                <div className="grid grid-cols-3 gap-2 md:gap-3">
                  {teamMembers.map((member, i) => (
                    <div
                      key={i}
                      className={`w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-[#1a3a5c] to-[#0f2847] rounded-xl border border-cyan-500/20 flex flex-col items-center justify-center hover:border-orange-500/50 transition-all duration-300 hover:-translate-y-2 cursor-pointer group/member ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                      style={{ transitionDelay: `${i * 150 + 300}ms` }}
                    >
                      <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-gray-500 to-gray-600 rounded-full mb-1 group-hover/member:from-orange-500 group-hover/member:to-orange-600 transition-colors flex items-center justify-center">
                        <Bot className="w-4 h-4 md:w-5 md:h-5 text-white" />
                      </div>
                      <span className="text-[8px] md:text-[9px] text-gray-400 group-hover/member:text-white transition-colors">
                        {member.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={`mt-4 md:mt-6 bg-[#0a1628]/80 rounded-xl p-3 md:p-4 border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-500 cursor-pointer group/info ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                style={{ transitionDelay: "600ms" }}
              >
                <h4 className="text-orange-500 font-semibold mb-1.5 text-xs md:text-sm group-hover/info:text-orange-400 transition-colors">
                  Nuestro Equipo
                </h4>
                <p className="text-gray-400 text-[10px] md:text-xs leading-relaxed group-hover/info:text-gray-300 transition-colors">
                  Desarrolladores especializados con experiencia en proyectos enterprise en Bolivia y Latinoamérica.
                </p>
              </div>
            </div>

            <div
              className={`absolute -bottom-3 -right-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl px-3 md:px-4 py-1.5 md:py-2 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-500 cursor-pointer hover:scale-105 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
              style={{ transitionDelay: "800ms" }}
            >
              <span className="text-white font-bold text-sm md:text-base">Bolivia</span>
              <span className="text-white/80 text-[10px] md:text-xs block">Desde 2020</span>
            </div>
          </div>

          <div
            className={`lg:col-span-3 space-y-5 md:space-y-6 transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
            style={{ transitionDelay: "200ms" }}
          >
            <div className="text-center lg:text-left">
              <span className="inline-block text-cyan-400 text-xs md:text-sm font-semibold tracking-wider uppercase px-4 py-2 bg-cyan-500/10 rounded-full border border-cyan-500/20">
                Nuestra Firma
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-4 md:mt-6 text-white">
                Excelencia <span className="text-orange-500">Técnica</span>
              </h2>
            </div>

            <p className="text-gray-400 leading-relaxed text-xs sm:text-sm md:text-base text-center lg:text-left">
              Somos una firma de consultoría tecnológica con sede en Bolivia, especializada en el desarrollo de soluciones empresariales de alto impacto.
              Trabajamos con las tecnologías más demandadas del mercado global y aplicamos estándares internacionales de calidad.
            </p>

            <p className="text-gray-400 leading-relaxed text-xs sm:text-sm md:text-base text-center lg:text-left">
              Nuestra experiencia abarca desde startups innovadoras hasta corporaciones establecidas en Latinoamérica. Le ayudamos a construir sistemas
              escalables, mantenibles y de alto rendimiento que impulsen el crecimiento de su organización.
            </p>

            <div className="grid grid-cols-2 gap-2.5 md:gap-3 pt-2">
              {features.map((feature, index) => (
                <div
                  key={feature.label}
                  className={`flex items-center gap-2.5 bg-[#0f2847]/50 rounded-lg p-2.5 md:p-3 border border-cyan-500/10 cursor-pointer transition-all duration-300 ${
                    hoveredFeature === index
                      ? "border-orange-500/50 bg-[#0f2847]/80 -translate-y-1 shadow-lg shadow-orange-500/10"
                      : "hover:border-cyan-500/30"
                  } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                  style={{ transitionDelay: `${index * 100 + 400}ms` }}
                  onMouseEnter={() => setHoveredFeature(index)}
                  onMouseLeave={() => setHoveredFeature(null)}
                >
                  <div
                    className={`transition-transform duration-300 ${hoveredFeature === index ? "scale-125 rotate-12" : ""}`}
                  >
                    <feature.icon
                      className={`w-4 h-4 md:w-5 md:h-5 ${feature.color} transition-colors ${hoveredFeature === index ? "text-orange-400" : ""}`}
                    />
                  </div>
                  <span
                    className={`text-[11px] md:text-xs font-medium transition-colors ${hoveredFeature === index ? "text-white" : "text-white"}`}
                  >
                    {feature.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-3 md:gap-4 pt-2">
              <div className="bg-[#0f2847]/50 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-4 md:p-6 hover:border-cyan-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 group">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-10 h-10 bg-cyan-500/10 rounded-lg flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                    <Target className="w-5 h-5 text-cyan-400" />
                  </div>
                  <h3 className="text-base md:text-lg font-bold text-white">Metodología</h3>
                </div>
                <p className="text-gray-400 leading-relaxed text-xs md:text-sm">
                  Aplicamos código limpio, arquitecturas enterprise y metodologías ágiles para garantizar soluciones de calidad superior.
                </p>
              </div>

              <div className="bg-[#0f2847]/50 backdrop-blur-sm border border-orange-500/20 rounded-xl p-4 md:p-6 hover:border-orange-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/10 group">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-10 h-10 bg-orange-500/10 rounded-lg flex items-center justify-center group-hover:bg-orange-500/20 transition-colors">
                    <Rocket className="w-5 h-5 text-orange-500" />
                  </div>
                  <h3 className="text-base md:text-lg font-bold text-white">Compromiso</h3>
                </div>
                <p className="text-gray-400 leading-relaxed text-xs md:text-sm">
                  Generamos valor continuo mediante comunicación transparente y colaboración estratégica con nuestros clientes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
