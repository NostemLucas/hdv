"use client"

import { useEffect, useRef, useState } from "react"
import { FileSearch, PenTool, Code2, Rocket, CheckCircle } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: FileSearch,
    title: "Análisis y Planning",
    description: "Levantamiento de requerimientos, análisis técnico y definición del alcance del proyecto.",
    details: ["Discovery meeting", "Especificación técnica", "Estimación y timeline"],
  },
  {
    number: "02",
    icon: PenTool,
    title: "Diseño y Arquitectura",
    description: "Diseño de solución técnica, arquitectura de sistema y prototipos funcionales.",
    details: ["System design", "Arquitectura de software", "UI/UX design"],
  },
  {
    number: "03",
    icon: Code2,
    title: "Desarrollo y QA",
    description: "Implementación con metodología ágil, code reviews y testing automatizado.",
    details: ["Sprints de desarrollo", "Testing continuo", "Code quality assurance"],
  },
  {
    number: "04",
    icon: Rocket,
    title: "Deploy y Soporte",
    description: "Despliegue a producción con CI/CD, monitoreo y soporte técnico continuo.",
    details: ["Deploy automatizado", "Monitoring 24/7", "Technical support"],
  },
]

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0)
  const [visibleSteps, setVisibleSteps] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"))
            setTimeout(() => {
              setVisibleSteps((prev) => [...new Set([...prev, index])])
            }, index * 200)
          }
        })
      },
      { threshold: 0.3 },
    )

    const cards = document.querySelectorAll("[data-process-card]")
    cards.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="proceso"
      className="relative min-h-screen flex items-center overflow-hidden py-16 md:py-20 lg:py-24"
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
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-cyan-500/0 via-cyan-500/20 to-cyan-500/0 animate-light-beam" />
        <div
          className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-orange-500/0 via-orange-500/15 to-orange-500/0 animate-light-beam"
          style={{ animationDelay: "2.5s" }}
        />
      </div>

      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl animate-pulse-slow" />
      <div
        className="absolute bottom-20 right-10 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl animate-pulse-slow"
        style={{ animationDelay: "2s" }}
      />

      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-14">
          <span className="inline-block text-cyan-400 text-xs md:text-sm font-semibold tracking-wider uppercase px-4 py-2 bg-cyan-500/10 rounded-full border border-cyan-500/20">
            Metodología
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-5 text-white">
            Proceso de <span className="text-orange-500">Desarrollo</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-2xl mx-auto text-sm md:text-base px-4">
            Metodología estructurada basada en mejores prácticas de la industria
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative max-w-6xl mx-auto">
          {/* Animated Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 -translate-y-1/2">
            <div className="h-1 bg-gradient-to-r from-cyan-500/20 via-orange-500/20 to-cyan-500/20 rounded-full" />
            {/* Animated progress */}
            <div
              className="absolute top-0 left-0 h-1 bg-gradient-to-r from-cyan-500 via-orange-500 to-cyan-500 rounded-full transition-all duration-1000"
              style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
            />
            {/* Glowing dot */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-orange-500 rounded-full shadow-lg shadow-orange-500/50 transition-all duration-1000"
              style={{ left: `${((activeStep + 0.5) / steps.length) * 100}%` }}
            >
              <div className="absolute inset-0 bg-orange-500 rounded-full animate-ping" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 lg:gap-7">
            {steps.map((step, index) => (
              <div
                key={step.number}
                data-process-card
                data-index={index}
                className={`relative transition-all duration-700 ${
                  visibleSteps.includes(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                onClick={() => setActiveStep(index)}
              >
                {/* Step Card */}
                <div
                  className={`relative bg-[#0f2847]/50 backdrop-blur-sm border rounded-xl p-5 md:p-6 cursor-pointer transition-all duration-500 ${
                    activeStep === index
                      ? "border-orange-500/50 shadow-lg shadow-orange-500/20 -translate-y-2 bg-[#0f2847]/80"
                      : "border-cyan-500/20 hover:border-cyan-500/40"
                  }`}
                >
                  {/* Number Badge */}
                  <div
                    className={`absolute -top-3 left-4 md:left-6 text-white text-xs md:text-sm font-bold px-3 md:px-4 py-1 rounded-full shadow-lg transition-all duration-300 ${
                      activeStep === index
                        ? "bg-gradient-to-r from-orange-500 to-orange-600 shadow-orange-500/30 scale-110"
                        : "bg-gradient-to-r from-cyan-600 to-cyan-700 shadow-cyan-500/30"
                    }`}
                  >
                    {step.number}
                  </div>

                  {/* Completed indicator */}
                  {index < activeStep && (
                    <div className="absolute top-4 right-4">
                      <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-green-500" />
                    </div>
                  )}

                  {/* Icon */}
                  <div
                    className={`w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center mt-3 md:mt-4 mb-3 md:mb-4 transition-all duration-500 ${
                      activeStep === index
                        ? "bg-gradient-to-br from-orange-500/20 to-orange-500/5 scale-110"
                        : "bg-gradient-to-br from-cyan-500/20 to-cyan-500/5"
                    }`}
                  >
                    <step.icon
                      className={`w-7 h-7 md:w-8 md:h-8 transition-all duration-500 ${
                        activeStep === index ? "text-orange-500 scale-110" : "text-cyan-400"
                      }`}
                    />
                  </div>

                  {/* Content */}
                  <h3
                    className={`text-base md:text-lg font-semibold mb-2 transition-colors duration-300 ${
                      activeStep === index ? "text-orange-400" : "text-white"
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-4">{step.description}</p>

                  {/* Details list */}
                  <ul className="space-y-1.5 md:space-y-2">
                    {step.details.map((detail, i) => (
                      <li key={i} className="flex items-center gap-2 text-[10px] md:text-xs text-gray-500">
                        <div className="w-1 h-1 bg-cyan-400 rounded-full flex-shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Active indicator line */}
                  <div
                    className={`absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-orange-500 to-cyan-500 rounded-full transition-all duration-500 ${
                      activeStep === index ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </div>

                {/* Arrow Connector */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-4 -translate-y-1/2 z-10">
                    <div
                      className={`w-8 h-8 bg-[#0f2847] border-2 rounded-full flex items-center justify-center transition-all duration-300 ${
                        index < activeStep
                          ? "border-green-500"
                          : index === activeStep
                            ? "border-orange-500 animate-pulse"
                            : "border-cyan-500/50"
                      }`}
                    >
                      <div
                        className={`w-0 h-0 border-t-4 border-b-4 border-l-6 border-transparent ml-1 transition-colors ${
                          index < activeStep
                            ? "border-l-green-500"
                            : index === activeStep
                              ? "border-l-orange-500"
                              : "border-l-cyan-500/50"
                        }`}
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Step indicator dots for mobile */}
          <div className="flex justify-center gap-2 mt-8 lg:hidden">
            {steps.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveStep(index)}
                className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
                  activeStep === index ? "bg-orange-500 w-6 md:w-8" : "bg-cyan-500/30 hover:bg-cyan-500/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
