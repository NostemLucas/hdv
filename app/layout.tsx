import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: "Hardevlabs | Desarrollo de Software y Consultoría Tecnológica",
    template: "%s | Hardevlabs",
  },
  description:
    "Hardevlab y Hardevlabs - Consultoría especializada en desarrollo de software empresarial. Expertos en soluciones cloud, desarrollo web, APIs escalables y arquitectura tech. Tecnologías: React, Next.js, Node.js, AWS, Docker, Kubernetes.",
  keywords: [
    "hardevlab",
    "hardevlabs",
    "desarrollo de software",
    "consultoría tecnológica",
    "desarrollo web",
    "arquitectura cloud",
    "AWS",
    "Docker",
    "Kubernetes",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "API REST",
    "GraphQL",
    "microservicios",
    "DevOps",
    "consultoría software",
    "transformación digital",
    "desarrollo empresarial",
    "software a medida",
    "aplicaciones web",
    "soluciones escalables",
    "PostgreSQL",
    "MongoDB",
    "desarrollo full-stack",
  ],
  authors: [{ name: "Hardevlabs" }],
  creator: "Hardevlabs",
  publisher: "Hardevlabs",
  metadataBase: new URL("https://hardevlabs.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://hardevlabs.com",
    siteName: "Hardevlabs",
    title: "Hardevlabs | Desarrollo de Software y Consultoría Tecnológica",
    description:
      "Consultoría especializada en desarrollo de software empresarial. Expertos en soluciones cloud, desarrollo web, APIs escalables y sistemas enterprise.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hardevlabs - Desarrollo de Software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hardevlabs | Desarrollo de Software y Consultoría Tecnológica",
    description:
      "Consultoría especializada en desarrollo de software empresarial. Expertos en cloud, web y APIs escalables.",
    images: ["/og-image.png"],
    creator: "@hardevlabs",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon",
  },
  verification: {
    google: "google-site-verification-code",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Hardevlabs",
    alternateName: ["Hardevlab", "Harbor Development Labs"],
    url: "https://hardevlabs.com",
    logo: "https://hardevlabs.com/logo.png",
    description:
      "Consultoría especializada en desarrollo de software empresarial. Expertos en soluciones cloud, desarrollo web, APIs escalables y arquitectura tech.",
    foundingDate: "2022",
    sameAs: [
      "https://twitter.com/hardevlabs",
      "https://linkedin.com/company/hardevlabs",
      "https://github.com/hardevlabs",
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "BO",
      addressLocality: "Bolivia",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Service",
      availableLanguage: ["Spanish", "English"],
    },
    knowsAbout: [
      "Software Development",
      "Cloud Architecture",
      "Web Development",
      "DevOps",
      "React",
      "Next.js",
      "Node.js",
      "AWS",
      "Docker",
      "Kubernetes",
      "TypeScript",
      "GraphQL",
      "PostgreSQL",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      ratingCount: "25",
      bestRating: "5",
    },
    offers: {
      "@type": "AggregateOffer",
      offerCount: "6",
      offers: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Desarrollo de Software Empresarial",
            description: "Desarrollo de aplicaciones web y móviles a medida con arquitecturas modernas",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Consultoría Cloud",
            description: "Migración y arquitectura cloud en AWS, Azure y GCP",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "DevOps y Automatización",
            description: "Implementación de pipelines CI/CD y gestión de infraestructura",
          },
        },
      ],
    },
  }

  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
