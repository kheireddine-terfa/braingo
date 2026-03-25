// src/app/page.tsx
import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import Stats from '@/components/home/Stats'
import ServicesPreview from '@/components/home/ServicesPreview'
import FeaturedProjects from '@/components/home/FeaturedProjects'
import CTA from '@/components/home/CTA'

export const metadata: Metadata = {
  title: 'Braingo — Digital, Software, AI & Data Solutions',
  description:
    'Braingo is a full-service digital agency building intelligent web, software, AI, and data products. Based in Algeria, serving clients worldwide.',
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <ServicesPreview />
      <FeaturedProjects />
      <CTA />
    </>
  )
}
