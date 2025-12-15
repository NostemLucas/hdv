import type { Metadata } from "next"
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import ServicesSection from "@/components/services-section"
import TechnologiesSection from "@/components/technologies-section"
import AboutSection from "@/components/about-section"
import ProcessSection from "@/components/process-section"
import TestimonialsSection from "@/components/testimonials-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"
import SectionDivider from "@/components/section-divider"

export const metadata: Metadata = {
  title: "Hardevlabs | Desarrollo de Software y Consultoría Tecnológica",
  description:
    "Hardevlab y Hardevlabs - Expertos en desarrollo de software empresarial. 50+ proyectos completados. Especialistas en React, Next.js, Node.js, AWS, Docker y Kubernetes. Consultoría tecnológica con resultados medibles.",
  openGraph: {
    title: "Hardevlabs | Desarrollo de Software y Consultoría Tecnológica",
    description:
      "Expertos en desarrollo de software empresarial. 50+ proyectos, 25+ clientes satisfechos. Especialistas en cloud, web y APIs escalables.",
    url: "https://hardevlabs.com",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hardevlabs - Consultoría de Software",
      },
    ],
  },
}

export default function Home() {
  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: "https://hardevlabs.com",
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <main className="min-h-screen bg-[#0a1628] text-white overflow-hidden relative">
        <Header />
        <HeroSection />
        <SectionDivider />
        <ServicesSection />
        <SectionDivider />
        <TechnologiesSection />
        <SectionDivider />
        <AboutSection />
        <SectionDivider />
        <ProcessSection />
        <SectionDivider />
        <TestimonialsSection />
        <SectionDivider />
        <ContactSection />
        <Footer />
      </main>
    </>
  )
}
