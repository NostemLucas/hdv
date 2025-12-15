"use client"

import { useEffect, useRef, useState } from "react"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "María González",
    role: "CTO",
    company: "Grupo Financiero Innova",
    content:
      "Migraron nuestra plataforma a AWS con Docker y Kubernetes. Optimizaron la infraestructura reduciendo costos operativos en 35%. Su conocimiento en arquitecturas cloud nos permitió escalar sin problemas.",
    rating: 5,
    initials: "MG",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    name: "Carlos Mendoza",
    role: "Director de Tecnología",
    company: "RetailCorp",
    content:
      "Desarrollaron nuestra plataforma e-commerce con Next.js, Node.js y PostgreSQL. La integración con Redis mejoró tiempos de carga en un 60%. Stack moderno y código muy bien documentado.",
    rating: 5,
    initials: "CM",
    gradient: "from-orange-500 to-red-600",
  },
  {
    name: "Ana Rodríguez",
    role: "VP Ingeniería",
    company: "LogiTech Solutions",
    content:
      "Implementaron una API GraphQL con TypeScript y NestJS que integró nuestros sistemas legacy. Redujeron tiempos de desarrollo en 40% y mejoraron la experiencia del equipo de frontend considerablemente.",
    rating: 5,
    initials: "AR",
    gradient: "from-purple-500 to-pink-600",
  },
]

export default function TestimonialsSection() {
  const [isVisible, setIsVisible] = useState(false)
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

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-20 md:py-28 lg:py-32">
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
        <div
          className={`text-center mb-10 md:mb-12 lg:mb-14 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <span className="inline-block text-cyan-400 text-xs md:text-sm font-semibold tracking-wider uppercase px-4 py-2 bg-cyan-500/10 rounded-full border border-cyan-500/20">
            Casos de Éxito
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-4 md:mt-5 text-white px-4">
            Clientes que <span className="text-orange-500">confían en nosotros</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-2xl mx-auto text-xs sm:text-sm md:text-base px-4">
            Resultados reales en proyectos de transformación digital
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={`relative bg-[#0f2847]/40 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-6 md:p-8 transition-all duration-700 hover:border-cyan-500/40 hover:bg-[#0f2847]/60 group ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Quote Icon */}
              <div className="absolute -top-3 -left-3 w-10 h-10 bg-gradient-to-br from-orange-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center border border-cyan-500/20">
                <Quote className="w-5 h-5 text-cyan-400/60" />
              </div>

              {/* Rating */}
              <div className="flex gap-0.5 mb-4 mt-2">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-orange-500 text-orange-500" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6 min-h-[120px]">
                &quot;{testimonial.content}&quot;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-cyan-500/10">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-sm bg-gradient-to-br ${testimonial.gradient} flex-shrink-0 group-hover:scale-110 transition-transform`}
                >
                  {testimonial.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-white font-semibold text-sm md:text-base">{testimonial.name}</h4>
                  <p className="text-gray-400 text-xs md:text-sm">{testimonial.role}</p>
                  <p className="text-cyan-400 text-xs">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
