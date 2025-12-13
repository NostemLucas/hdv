# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 16 landing page for "Hardevlabs" (Harbor Development Labs) - a software development company. The site features a space-themed single-page design with animated components and interactive elements. Content is in Spanish.

## Commands

### Development
```bash
npm run dev          # Start development server on http://localhost:3000
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## Architecture

### Tech Stack
- **Framework**: Next.js 16 (App Router)
- **React**: 19.2.0
- **TypeScript**: Strict mode enabled
- **Styling**: Tailwind CSS v4 with custom OKLCH color palette
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Forms**: react-hook-form + zod validation
- **Charts**: Recharts
- **Icons**: Lucide React
- **Analytics**: Vercel Analytics

### Project Structure

```
├── app/
│   ├── layout.tsx         # Root layout with metadata, Analytics
│   ├── page.tsx           # Main page - composes all sections
│   └── globals.css        # Tailwind imports + custom OKLCH color vars
├── components/
│   ├── header.tsx         # Sticky nav with scroll detection
│   ├── hero-section.tsx   # Animated hero with typing effect
│   ├── services-section.tsx
│   ├── technologies-section.tsx
│   ├── about-section.tsx
│   ├── process-section.tsx
│   ├── testimonials-section.tsx
│   ├── contact-section.tsx
│   ├── footer.tsx
│   ├── parallax-background.tsx
│   ├── stars-background.tsx
│   ├── hero-robot.tsx
│   ├── robot-logo.tsx
│   ├── animated-card.tsx
│   ├── theme-provider.tsx
│   └── ui/               # shadcn/ui components
├── lib/
│   └── utils.ts          # cn() helper (clsx + tailwind-merge)
└── hooks/
    ├── use-mobile.ts     # Mobile breakpoint detection
    └── use-toast.ts      # Toast notifications
```

### Key Architecture Patterns

**Single Page Application**: [app/page.tsx](app/page.tsx) is the main entry point that composes all sections in order. Each section is a separate component in the `components/` directory.

**Client Components**: Most components use `"use client"` directive due to animations, scroll effects, and interactivity:
- Hero section has typing animation and counters
- Header has scroll-based styling and active section tracking
- Background components use canvas/animation effects

**Path Aliases**: Import paths use `@/*` alias (maps to project root via [tsconfig.json](tsconfig.json:25-29)):
```typescript
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
```

**shadcn/ui Integration**: UI components in `components/ui/` follow shadcn patterns:
- Configured in [components.json](components.json) with "new-york" style
- Uses Radix UI primitives with Tailwind styling
- Components are copied into the project (not imported from package)

**Styling System**:
- Custom OKLCH color palette for space theme (blues, cyans, yellows)
- CSS variables defined in [app/globals.css](app/globals.css:6-41)
- Tailwind v4 with `@tailwindcss/postcss` plugin
- `tw-animate-css` for animations
- `cn()` utility combines clsx + tailwind-merge for conditional classes

### Build Configuration

**Next.js Config** ([next.config.mjs](next.config.mjs)):
- `ignoreBuildErrors: true` - TypeScript errors don't block builds
- `unoptimized: true` - Images served without optimization

**PostCSS** ([postcss.config.mjs](postcss.config.mjs)):
- Uses `@tailwindcss/postcss` plugin (Tailwind v4 architecture)

**TypeScript**:
- Strict mode enabled
- Module resolution: "bundler"
- JSX: "react-jsx" (automatic runtime)

### Component Patterns

**Animation Effects**:
- Typing effects use interval-based state updates
- Counters animate on scroll using Intersection Observer
- Canvas-based particle systems for backgrounds
- Mouse tracking for parallax effects

**Scroll Behavior**:
- Header tracks active section via `getBoundingClientRect()`
- Smooth scrolling to sections via anchor links
- Sticky header with backdrop blur when scrolled

**Form Handling**:
- react-hook-form for form state
- zod for validation schemas (see contact-section.tsx)

## Development Notes

- Language: Site content is in Spanish (España)
- Mobile-first responsive design
- All section components are self-contained with their own state/effects
- Heavy use of Tailwind's arbitrary values and OKLCH colors
