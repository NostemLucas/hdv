import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import ServicesSection from "@/components/services-section"
import TechnologiesSection from "@/components/technologies-section"
import AboutSection from "@/components/about-section"
import ProcessSection from "@/components/process-section"
import TestimonialsSection from "@/components/testimonials-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"
import ParallaxBackground from "@/components/parallax-background"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a1628] text-white overflow-hidden relative">
      <ParallaxBackground />
      <Header />
      <HeroSection />
      <ServicesSection />
      <TechnologiesSection />
      <AboutSection />
      <ProcessSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
