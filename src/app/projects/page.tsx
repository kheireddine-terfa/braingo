// src/app/projects/page.tsx
import type { Metadata } from 'next'
import ProjectsHero from '@/components/projects/ProjectsHero'
import ProjectFilter from '@/components/projects/ProjectFilter'
import CTA from '@/components/home/CTA'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    "Browse Braingo's portfolio of web, mobile, AI, and data projects built for clients across industries.",
}

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />
      <section className="section-padding">
        <div className="container-custom">
          <ProjectFilter />
        </div>
      </section>
      <CTA />
    </>
  )
}
