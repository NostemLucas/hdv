"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Rocket, Twitter, Linkedin, Github, Instagram, ArrowUp, Send, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const footerLinks = {
  servicios: [
    { name: "Desarrollo Web", href: "#" },
    { name: "Apps Móviles", href: "#" },
    { name: "Consultoría", href: "#" },
    { name: "Mantenimiento", href: "#" },
  ],
  empresa: [
    { name: "Nosotros", href: "#nosotros" },
    { name: "Proceso", href: "#proceso" },
    { name: "Casos de Éxito", href: "#" },
    { name: "Blog", href: "#" },
  ],
  legal: [
    { name: "Términos", href: "#" },
    { name: "Privacidad", href: "#" },
    { name: "Cookies", href: "#" },
  ],
}

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Instagram, href: "#", label: "Instagram" },
]

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [hoveredLink, setHoveredLink] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)
  const [particles] = useState(() =>
    Array.from({ length: 20 }, () => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
    })),
  )

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setTimeout(() => {
        setIsSubscribed(false)
        setEmail("")
      }, 3000)
    }
  }

  return (
    <footer className="relative bg-[#060d18] border-t border-cyan-500/10 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute bottom-0 left-1/4 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: "10s" }}
        />
        <div
          className="absolute top-0 right-1/4 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: "8s" }}
        />
      </div>

      {/* Floating particles */}
      {mounted &&
        particles.map((particle, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-500/30 rounded-full animate-pulse"
            style={{
              top: `${particle.top}%`,
              left: `${particle.left}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`,
            }}
          />
        ))}

      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Newsletter Section */}
        <div className="max-w-2xl mx-auto text-center mb-16 p-8 bg-gradient-to-r from-[#0f2847]/50 to-[#0a1628]/50 rounded-2xl border border-cyan-500/20 backdrop-blur-sm">
          <div className="inline-flex items-center gap-2 text-cyan-400 mb-4">
            <Sparkles className="w-5 h-5 animate-pulse" />
            <span className="text-sm font-semibold tracking-wider uppercase">Newsletter</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Únete a Nuestra Órbita</h3>
          <p className="text-gray-400 mb-6">Recibe las últimas noticias y actualizaciones del universo tech.</p>

          {isSubscribed ? (
            <div className="flex items-center justify-center gap-2 text-green-400 animate-in fade-in zoom-in duration-300">
              <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span>¡Gracias por suscribirte!</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-[#0a1628] border-cyan-500/20 text-white placeholder:text-gray-500 focus:border-orange-500"
                required
              />
              <Button
                type="submit"
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-105 transition-all duration-300"
              >
                <Send className="w-4 h-4" />
              </Button>
            </form>
          )}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-6">
            <a href="#inicio" className="flex items-center gap-2 group w-fit">
              <div className="relative w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center shadow-lg shadow-orange-500/30 group-hover:shadow-orange-500/50 group-hover:scale-110 transition-all duration-300">
                <Rocket className="w-6 h-6 text-white group-hover:rotate-12 transition-transform duration-300" />
                <div className="absolute inset-0 rounded-lg border-2 border-orange-500/50 opacity-0 group-hover:opacity-100 group-hover:animate-pulse-ring" />
              </div>
              <span className="text-xl font-bold tracking-tight">
                <span className="text-white group-hover:text-cyan-400 transition-colors">HARDEV</span>
                <span className="text-orange-500">LABS</span>
              </span>
            </a>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              Tu nave nodriza en el universo del desarrollo de software. Navegamos juntos hacia el éxito de tu proyecto.
            </p>

            {/* Social Links with enhanced animations */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-[#0f2847] border border-cyan-500/20 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-orange-500/50 hover:bg-orange-500/10 hover:scale-110 hover:-translate-y-1 transition-all duration-300 group"
                  aria-label={social.label}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <social.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Links with hover animations */}
          <div>
            <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-500 rounded-full" />
              Servicios
            </h4>
            <ul className="space-y-3">
              {footerLinks.servicios.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm inline-flex items-center gap-2 group"
                    onMouseEnter={() => setHoveredLink(link.name)}
                    onMouseLeave={() => setHoveredLink(null)}
                  >
                    <span
                      className={`w-0 h-px bg-cyan-400 transition-all duration-300 ${hoveredLink === link.name ? "w-3" : ""}`}
                    />
                    <span
                      className={`transition-transform duration-300 ${hoveredLink === link.name ? "translate-x-1" : ""}`}
                    >
                      {link.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-cyan-400 rounded-full" />
              Empresa
            </h4>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm inline-flex items-center gap-2 group"
                    onMouseEnter={() => setHoveredLink(link.name)}
                    onMouseLeave={() => setHoveredLink(null)}
                  >
                    <span
                      className={`w-0 h-px bg-cyan-400 transition-all duration-300 ${hoveredLink === link.name ? "w-3" : ""}`}
                    />
                    <span
                      className={`transition-transform duration-300 ${hoveredLink === link.name ? "translate-x-1" : ""}`}
                    >
                      {link.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-500 rounded-full" />
              Legal
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm inline-flex items-center gap-2 group"
                    onMouseEnter={() => setHoveredLink(link.name)}
                    onMouseLeave={() => setHoveredLink(null)}
                  >
                    <span
                      className={`w-0 h-px bg-cyan-400 transition-all duration-300 ${hoveredLink === link.name ? "w-3" : ""}`}
                    />
                    <span
                      className={`transition-transform duration-300 ${hoveredLink === link.name ? "translate-x-1" : ""}`}
                    >
                      {link.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-cyan-500/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© 2025 Hardevlabs. Todos los derechos reservados.</p>
          <p className="text-gray-500 text-sm flex items-center gap-2">
            Diseñado con{" "}
            <span className="text-orange-500 animate-pulse inline-block hover:scale-125 transition-transform cursor-pointer">
              ♥
            </span>{" "}
            en Bolivia
          </p>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-110 transition-all duration-300 z-50 ${
          showBackToTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
        }`}
        aria-label="Volver arriba"
      >
        <ArrowUp className="w-5 h-5" />
        <div className="absolute inset-0 rounded-full border-2 border-orange-500/50 animate-ping" />
      </button>
    </footer>
  )
}
