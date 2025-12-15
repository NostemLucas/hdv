"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import RobotLogo from "@/components/robot-logo"

const navLinks = [
  { name: "Inicio", href: "#inicio" },
  { name: "Servicios", href: "#servicios" },
  { name: "Tecnologías", href: "#tecnologias" },
  { name: "Nosotros", href: "#nosotros" },
  { name: "Proceso", href: "#proceso" },
  { name: "Contacto", href: "#contacto" },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("inicio")

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      // Close mobile menu on scroll
      if (mobileMenuOpen) {
        setMobileMenuOpen(false)
      }

      const sections = navLinks.map((link) => link.href.replace("#", ""))
      for (const section of sections.reverse()) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 150) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [mobileMenuOpen])

  return (
    <>
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#0a1628]/95 backdrop-blur-lg border-b border-cyan-500/20 py-3" : "bg-[#0a1628]/80 backdrop-blur-md py-4"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <a href="#inicio" className="flex items-center gap-3 group">
            <div className="relative">
              <RobotLogo size="md" animated={true} />
              <div className="absolute inset-0 rounded-lg bg-orange-500/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              <span className="text-white group-hover:text-cyan-400 transition-colors">HARDEV</span>
              <span className="text-orange-500">LABS</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group ${
                  activeSection === link.href.replace("#", "") ? "text-cyan-400" : "text-gray-300 hover:text-white"
                }`}
              >
                {link.name}
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-cyan-400 to-orange-500 rounded-full transition-all duration-300 ${
                    activeSection === link.href.replace("#", "") ? "w-1/2" : "w-0 group-hover:w-1/4"
                  }`}
                />
                <span className="absolute inset-0 rounded-lg bg-cyan-500/0 group-hover:bg-cyan-500/5 transition-colors" />
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button className="relative bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold px-6 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105 overflow-hidden group">
              <span className="relative z-10">Iniciar Misión</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2 hover:bg-white/5 rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6 animate-in spin-in-90" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </header>

    {/* Mobile Menu - Elegant Sidebar */}
    {/* Backdrop */}
    <div
      className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] md:hidden transition-opacity duration-300 ${
        mobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onClick={() => setMobileMenuOpen(false)}
    />

    {/* Sidebar Panel */}
    <div
      className={`fixed top-0 right-0 h-full w-[85%] max-w-sm bg-[#0a1628] border-l border-cyan-500/20 z-[70] md:hidden transform transition-transform duration-300 ease-out shadow-2xl ${
        mobileMenuOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="h-full flex flex-col">
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-6 border-b border-cyan-500/10">
          <div>
            <h2 className="text-white text-lg font-bold tracking-tight">HARDEVLABS</h2>
            <p className="text-cyan-400 text-xs mt-0.5">Navegación</p>
          </div>
          <button
            className="w-10 h-10 flex items-center justify-center rounded-lg border border-cyan-500/20 text-gray-400 hover:text-white hover:border-cyan-500/40 hover:bg-cyan-500/5 transition-all"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-6 py-8">
          <div className="space-y-1">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className={`group block py-3.5 px-4 rounded-lg transition-all duration-200 ${
                  activeSection === link.href.replace("#", "")
                    ? "bg-cyan-500/10 text-cyan-400"
                    : "text-gray-300 hover:text-white hover:bg-white/5"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{link.name}</span>
                  <div
                    className={`w-1.5 h-1.5 rounded-full transition-all ${
                      activeSection === link.href.replace("#", "")
                        ? "bg-cyan-400 scale-100"
                        : "bg-gray-600 scale-0 group-hover:scale-100"
                    }`}
                  />
                </div>
              </a>
            ))}
          </div>
        </nav>

        {/* Sidebar Footer */}
        <div className="p-6 border-t border-cyan-500/10">
          <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-medium py-3.5 rounded-lg shadow-lg shadow-orange-500/20 transition-all duration-200">
            Contactar
          </Button>
          <p className="text-center text-xs text-gray-500 mt-4">
            © 2024 Hardevlabs
          </p>
        </div>
      </div>
    </div>
    </>
  )
}
