"use client"

import { useState } from "react"
import { Code, Shield, Cog, Database, Cpu, Cloud } from "lucide-react"
import AnimatedCard from "@/components/animated-card"

const services = [
  {
    icon: Code,
    title: "Desarrollo de Software",
    description: "Creamos soluciones a medida con las últimas tecnologías para impulsar tu negocio al siguiente nivel.",
  },
  {
    icon: Shield,
    title: "Seguridad Digital",
    description: "Protegemos tus sistemas con las mejores prácticas de ciberseguridad y auditorías constantes.",
  },
  {
    icon: Cog,
    title: "Mantenimiento",
    description: "Mantenemos tus sistemas funcionando de manera óptima con soporte continuo y actualizaciones.",
  },
  {
    icon: Database,
    title: "Gestión de Datos",
    description: "Administramos y optimizamos tus bases de datos para máximo rendimiento y disponibilidad.",
  },
  {
    icon: Cpu,
    title: "Automatización",
    description: "Automatizamos procesos repetitivos para aumentar la eficiencia de tu organización.",
  },
  {
    icon: Cloud,
    title: "Soluciones Cloud",
    description: "Migramos y gestionamos tu infraestructura en la nube con las mejores plataformas.",
  },
]

export default function ServicesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="servicios" className="relative min-h-screen flex items-center overflow-hidden py-20">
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

      <div className="absolute top-20 right-10 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl animate-pulse-slow" />
      <div
        className="absolute bottom-20 left-10 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl animate-pulse-slow"
        style={{ animationDelay: "2s" }}
      />

      <div className="container mx-auto px-6 md:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-cyan-400 text-sm font-semibold tracking-wider uppercase px-4 py-2 bg-cyan-500/10 rounded-full border border-cyan-500/20">
            Arsenal de la Nave
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-6 text-white">
            Nuestros <span className="text-orange-500">Servicios</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-sm md:text-base">
            Equipados con las herramientas más avanzadas para llevar tu proyecto al éxito
          </p>
        </div>

        {/* Services Grid */}
        <div className="relative max-w-6xl mx-auto">
          {/* Central orbital element */}
          <div className="hidden lg:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-[#0f2847] to-[#0a1628] rounded-full border-2 border-cyan-500/30 items-center justify-center z-20 group cursor-pointer hover:border-cyan-400/50 transition-colors">
            <div
              className="absolute inset-0 rounded-full border border-cyan-500/20 animate-ping"
              style={{ animationDuration: "3s" }}
            />
            <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-orange-500/40">
              <Cpu className="w-8 h-8 text-white" />
            </div>
          </div>

          {/* Orbital lines */}
          <div
            className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-cyan-500/10 rounded-full animate-spin"
            style={{ animationDuration: "60s" }}
          />
          <div
            className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-cyan-500/10 rounded-full animate-spin"
            style={{ animationDuration: "90s", animationDirection: "reverse" }}
          />

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <AnimatedCard key={service.title} index={index} className="group">
                <div onMouseEnter={() => setHoveredIndex(index)} onMouseLeave={() => setHoveredIndex(null)}>
                  {/* Icon */}
                  <div className="relative w-14 h-14 bg-gradient-to-br from-cyan-500/20 to-cyan-500/5 rounded-lg flex items-center justify-center mb-4 group-hover:from-orange-500/20 group-hover:to-orange-500/5 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <service.icon className="w-7 h-7 text-cyan-400 group-hover:text-orange-500 transition-colors duration-300" />
                    <div className="absolute inset-0 rounded-lg bg-cyan-500/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-orange-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>

                  {/* Index Number */}
                  <div
                    className={`absolute top-4 right-4 text-4xl font-bold transition-colors duration-300 ${hoveredIndex === index ? "text-orange-500/20" : "text-cyan-500/10"}`}
                  >
                    0{index + 1}
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
