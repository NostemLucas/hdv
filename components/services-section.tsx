"use client"

import { useState } from "react"
import { Code, Shield, Cog, Database, Cpu, Cloud } from "lucide-react"
import AnimatedCard from "@/components/animated-card"

const services = [
  {
    icon: Code,
    title: "Desarrollo de Soluciones Empresariales",
    description: "Le asistimos en la construcción de aplicaciones web y móviles a medida, aplicando arquitecturas modernas y metodologías ágiles probadas.",
  },
  {
    icon: Shield,
    title: "Aseguramiento de Calidad",
    description: "Implementamos estándares de calidad mediante revisiones de código, testing automatizado y auditorías de seguridad exhaustivas.",
  },
  {
    icon: Cog,
    title: "Soporte y Mantenimiento Continuo",
    description: "Brindamos acompañamiento técnico permanente, actualizaciones de seguridad y optimización continua del rendimiento de sus sistemas.",
  },
  {
    icon: Database,
    title: "Arquitectura y Gestión de Datos",
    description: "Diseñamos e implementamos arquitecturas de datos escalables, optimizamos consultas y gestionamos migraciones de información crítica.",
  },
  {
    icon: Cpu,
    title: "DevOps y Automatización",
    description: "Establecemos pipelines de CI/CD, automatizamos despliegues y gestionamos infraestructura como código para mayor eficiencia.",
  },
  {
    icon: Cloud,
    title: "Consultoría en Cloud",
    description: "Le guiamos en la migración y arquitectura cloud (AWS, Azure, GCP), implementando contenedorización y orquestación enterprise.",
  },
]

export default function ServicesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="servicios" className="relative overflow-hidden py-20 md:py-28 lg:py-32">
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

      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12 lg:mb-14">
          <span className="inline-block text-cyan-400 text-xs md:text-sm font-semibold tracking-wider uppercase px-4 py-2 bg-cyan-500/10 rounded-full border border-cyan-500/20">
            Nuestros Servicios
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-4 md:mt-5 text-white px-4">
            Soluciones <span className="text-orange-500">Integrales</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-2xl mx-auto text-xs sm:text-sm md:text-base px-4">
            Acompañamos a su organización en cada etapa del ciclo de vida del desarrollo de software
          </p>
        </div>

        {/* Services Grid */}
        <div className="relative max-w-6xl mx-auto">
          {/* Central orbital element - Reduced size */}
          <div className="hidden lg:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gradient-to-br from-[#0f2847] to-[#0a1628] rounded-full border-2 border-cyan-500/30 items-center justify-center z-20 group cursor-pointer hover:border-cyan-400/50 transition-colors">
            <div
              className="absolute inset-0 rounded-full border border-cyan-500/20 animate-ping"
              style={{ animationDuration: "3s" }}
            />
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-orange-500/40">
              <Cpu className="w-6 h-6 text-white" />
            </div>
          </div>

          {/* Orbital lines - Reduced size */}
          <div
            className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-cyan-500/10 rounded-full animate-spin"
            style={{ animationDuration: "60s" }}
          />
          <div
            className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] border border-cyan-500/10 rounded-full animate-spin"
            style={{ animationDuration: "90s", animationDirection: "reverse" }}
          />

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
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
