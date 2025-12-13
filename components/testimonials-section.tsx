"use client"

import { useEffect, useRef, useState } from "react"
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    name: "María González",
    role: "CEO, TechStart",
    content:
      "Hardevlabs transformó completamente nuestra infraestructura digital. Su equipo es increíblemente profesional y siempre disponible.",
    rating: 5,
    image: "/professional-woman-portrait.png",
  },
  {
    name: "Carlos Mendoza",
    role: "CTO, InnovaGroup",
    content:
      "La calidad de su trabajo y su compromiso con los plazos es excepcional. Sin duda, los mejores partners tecnológicos que hemos tenido.",
    rating: 5,
    image: "/professional-man-portrait.png",
  },
  {
    name: "Ana Rodríguez",
    role: "Directora de Ops, DataFlow",
    content:
      "Gracias a Hardevlabs, pudimos automatizar procesos que antes nos tomaban días. Su enfoque innovador marca la diferencia.",
    rating: 5,
    image: "/confident-businesswoman.png",
  },
]

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!isAutoPlaying) return
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [isAutoPlaying])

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

  const nextTestimonial = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center overflow-hidden py-16 md:py-20 lg:py-24">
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

      <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl animate-pulse-slow" />
      <div
        className="absolute bottom-20 left-10 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl animate-pulse-slow"
        style={{ animationDelay: "2s" }}
      />

      <div className="absolute top-20 right-20 shooting-star opacity-30" style={{ animationDelay: "0s" }}>
        <div className="w-2 h-2 bg-orange-500 rounded-full shadow-lg shadow-orange-500/50">
          <div className="absolute top-0 left-0 w-20 h-0.5 bg-gradient-to-l from-transparent to-orange-500/50" />
        </div>
      </div>

      <div className="absolute top-40 right-40 shooting-star opacity-30" style={{ animationDelay: "2s" }}>
        <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50">
          <div className="absolute top-0 left-0 w-16 h-0.5 bg-gradient-to-l from-transparent to-cyan-400/50" />
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-8 lg:px-12 relative z-10">
        <div
          className={`text-center mb-12 md:mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <span className="inline-block text-cyan-400 text-sm font-semibold tracking-wider uppercase px-4 py-2 bg-cyan-500/10 rounded-full border border-cyan-500/20">
            Señales del Cosmos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-6 text-white">
            <span className="text-orange-500">Testimonios</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base mt-4 max-w-2xl mx-auto">
            Lo que dicen nuestros clientes sobre su viaje con nosotros
          </p>
        </div>

        <div
          className={`max-w-5xl mx-auto mb-12 transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="relative bg-gradient-to-br from-[#0f2847]/80 to-[#0a1628]/80 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 md:p-12">
            <div className="absolute -top-6 -left-4 text-orange-500/20">
              <Quote className="w-16 h-16 md:w-20 md:h-20" />
            </div>

            <div className="relative">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`transition-all duration-500 ${
                    currentIndex === index ? "opacity-100 translate-x-0" : "opacity-0 absolute inset-0 translate-x-10"
                  }`}
                >
                  <div className="flex gap-1 mb-4 md:mb-6 justify-center">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 md:w-6 md:h-6 fill-orange-500 text-orange-500"
                        style={{ animationDelay: `${i * 100}ms` }}
                      />
                    ))}
                  </div>

                  <p className="text-base md:text-xl lg:text-2xl text-gray-200 leading-relaxed text-center mb-6 md:mb-8 italic px-2 md:px-0">
                    &quot;{testimonial.content}&quot;
                  </p>

                  <div className="flex items-center justify-center gap-3 md:gap-4">
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden border-2 border-orange-500/50 flex-shrink-0">
                      <img
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="text-left">
                      <h4 className="text-white font-semibold text-base md:text-lg">{testimonial.name}</h4>
                      <p className="text-cyan-400 text-sm md:text-base">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="absolute top-1/2 -translate-y-1/2 left-2 right-2 md:left-4 md:right-4 flex justify-between pointer-events-none">
              <Button
                variant="outline"
                size="icon"
                className="pointer-events-auto border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 bg-[#0a1628]/80 rounded-full w-8 h-8 md:w-10 md:h-10"
                onClick={prevTestimonial}
              >
                <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="pointer-events-auto border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 bg-[#0a1628]/80 rounded-full w-8 h-8 md:w-10 md:h-10"
                onClick={nextTestimonial}
              >
                <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
              </Button>
            </div>

            <div className="absolute top-4 right-4 w-12 h-12">
              <div className="absolute top-0 right-0 w-8 h-px bg-gradient-to-l from-cyan-500/50 to-transparent" />
              <div className="absolute top-0 right-0 w-px h-8 bg-gradient-to-b from-cyan-500/50 to-transparent" />
            </div>
            <div className="absolute bottom-4 left-4 w-12 h-12">
              <div className="absolute bottom-0 left-0 w-8 h-px bg-gradient-to-r from-orange-500/50 to-transparent" />
              <div className="absolute bottom-0 left-0 w-px h-8 bg-gradient-to-t from-orange-500/50 to-transparent" />
            </div>
          </div>

          <div className="flex justify-center gap-3 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsAutoPlaying(false)
                  setCurrentIndex(index)
                }}
                className={`transition-all duration-300 rounded-full ${
                  currentIndex === index ? "w-8 h-2 bg-orange-500" : "w-2 h-2 bg-cyan-500/30 hover:bg-cyan-500/50"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={`relative bg-[#0f2847]/50 backdrop-blur-sm border rounded-xl p-4 md:p-6 cursor-pointer transition-all duration-500 ${
                currentIndex === index
                  ? "border-orange-500/50 shadow-lg shadow-orange-500/10 scale-105"
                  : "border-cyan-500/20 hover:border-cyan-500/40 hover:scale-102"
              }`}
              onClick={() => {
                setIsAutoPlaying(false)
                setCurrentIndex(index)
              }}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="absolute -top-3 -left-2 text-cyan-500/20">
                <Quote className="w-8 h-8 md:w-10 md:h-10" />
              </div>

              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border-2 transition-colors flex-shrink-0 ${currentIndex === index ? "border-orange-500" : "border-cyan-500/30"}`}
                >
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm">{testimonial.name}</h4>
                  <p className="text-cyan-400 text-xs">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex gap-0.5">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-orange-500 text-orange-500" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
