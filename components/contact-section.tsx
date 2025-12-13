"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Send,
  MapPin,
  Mail,
  Phone,
  Satellite,
  CheckCircle,
  Loader2,
  Twitter,
  Linkedin,
  Github,
  Instagram,
} from "lucide-react"

const socialLinks = [
  { icon: Twitter, href: "#twitter", label: "Twitter" },
  { icon: Linkedin, href: "#linkedin", label: "LinkedIn" },
  { icon: Github, href: "#github", label: "GitHub" },
  { icon: Instagram, href: "#instagram", label: "Instagram" },
]

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsSubmitted(true)

    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: "", email: "", message: "" })
    }, 3000)
  }

  return (
    <section ref={sectionRef} id="contacto" className="relative min-h-screen flex items-center overflow-hidden py-16 md:py-20 lg:py-24">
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

      <div className="absolute top-20 left-20 text-cyan-500/10 animate-float" style={{ animationDuration: "8s" }}>
        <Satellite className="w-24 h-24" />
      </div>

      <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl animate-pulse-slow" />
      <div
        className="absolute bottom-20 left-10 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl animate-pulse-slow"
        style={{ animationDelay: "2s" }}
      />

      <div className="container mx-auto px-6 md:px-8 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 max-w-7xl mx-auto">
          {/* Contact Info */}
          <div
            className={`space-y-8 transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <div>
              <span className="inline-block text-cyan-400 text-sm font-semibold tracking-wider uppercase px-4 py-2 bg-cyan-500/10 rounded-full border border-cyan-500/20">
                Contacto
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-6 text-white">
                Hablemos de tu <span className="text-orange-500">Proyecto</span>
              </h2>
              <p className="text-gray-400 mt-4 text-sm md:text-base">
                ¿Tienes un proyecto en mente? Contáctanos para una consultoría inicial sin compromiso.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-4">
              {[
                { icon: MapPin, label: "Ubicación", value: "Ciudad de México, México" },
                { icon: Mail, label: "Email", value: "contacto@hardevlabs.com" },
                { icon: Phone, label: "Teléfono", value: "+52 55 1234 5678" },
              ].map((item, index) => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 group cursor-pointer p-3 rounded-lg hover:bg-cyan-500/5 transition-all duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-cyan-500/5 rounded-lg flex items-center justify-center border border-cyan-500/20 group-hover:border-cyan-500/40 group-hover:scale-110 transition-all duration-300">
                    <item.icon className="w-5 h-5 text-cyan-400 group-hover:text-orange-500 transition-colors" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">{item.label}</p>
                    <p className="text-white font-medium group-hover:text-cyan-400 transition-colors">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              {socialLinks.map((social, index) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-12 h-12 bg-[#0f2847] border border-cyan-500/20 rounded-lg flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:scale-110 hover:-translate-y-1 transition-all duration-300"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <span className="sr-only">{social.label}</span>
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div
            className={`transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <div className="bg-[#0f2847]/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-500/30 transition-colors relative overflow-hidden">
              {/* Success overlay */}
              {isSubmitted && (
                <div className="absolute inset-0 bg-[#0f2847]/95 backdrop-blur-sm flex flex-col items-center justify-center z-20 animate-in fade-in duration-300">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mb-4 animate-in zoom-in duration-500">
                    <CheckCircle className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-white text-xl font-semibold mb-2">¡Mensaje Enviado!</h3>
                  <p className="text-gray-400 text-center">Nos pondremos en contacto contigo pronto.</p>
                </div>
              )}

              <h3 className="text-xl font-semibold text-white mb-6">Solicita una Consulta</h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="relative">
                  <label
                    htmlFor="name"
                    className={`block text-sm mb-2 transition-colors ${focusedField === "name" ? "text-cyan-400" : "text-gray-400"}`}
                  >
                    Nombre Completo
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Tu nombre"
                    className={`bg-[#0a1628] border-cyan-500/20 text-white placeholder:text-gray-500 transition-all duration-300 ${
                      focusedField === "name"
                        ? "border-orange-500 shadow-lg shadow-orange-500/10"
                        : "focus:border-orange-500"
                    }`}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    required
                  />
                </div>

                <div className="relative">
                  <label
                    htmlFor="email"
                    className={`block text-sm mb-2 transition-colors ${focusedField === "email" ? "text-cyan-400" : "text-gray-400"}`}
                  >
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="tu@email.com"
                    className={`bg-[#0a1628] border-cyan-500/20 text-white placeholder:text-gray-500 transition-all duration-300 ${
                      focusedField === "email"
                        ? "border-orange-500 shadow-lg shadow-orange-500/10"
                        : "focus:border-orange-500"
                    }`}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    required
                  />
                </div>

                <div className="relative">
                  <label
                    htmlFor="message"
                    className={`block text-sm mb-2 transition-colors ${focusedField === "message" ? "text-cyan-400" : "text-gray-400"}`}
                  >
                    Mensaje
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Cuéntanos sobre tu proyecto..."
                    rows={4}
                    className={`bg-[#0a1628] border-cyan-500/20 text-white placeholder:text-gray-500 resize-none transition-all duration-300 ${
                      focusedField === "message"
                        ? "border-orange-500 shadow-lg shadow-orange-500/10"
                        : "focus:border-orange-500"
                    }`}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    required
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-6 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        Enviar Mensaje
                        <Send className="ml-2 w-4 h-4" />
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 py-6 bg-transparent hover:scale-[1.02] transition-all duration-300"
                  >
                    Agendar Llamada
                  </Button>
                </div>
              </form>

              {/* Decorative corner */}
              <div className="absolute bottom-0 right-0 w-24 h-24 overflow-hidden pointer-events-none">
                <div className="absolute bottom-4 right-4 w-12 h-12 border-r-2 border-b-2 border-cyan-500/20 rounded-br-xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
