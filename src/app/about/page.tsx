// src/app/about/page.tsx
import type { Metadata } from 'next'
import AboutHero from '@/components/about/AboutHero'
import Mission from '@/components/about/Mission'
import Team from '@/components/about/Team'
import CTA from '@/components/home/CTA'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Braingo — our story, mission, values, and the talented team behind our digital, software, AI, and data solutions.',
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Mission />
      <Team />
      <CTA />
    </>
  )
}
