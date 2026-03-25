// src/app/services/page.tsx
import type { Metadata } from 'next'
import ServicesHero from '@/components/services/ServicesHero'
import ServiceCard from '@/components/services/ServiceCard'
import CTA from '@/components/home/CTA'
import { services } from '@/data/services'

export const metadata: Metadata = {
  title: 'Services',
  description:
    "Explore Braingo's four core service pillars: Digital Solutions, Software Solutions, AI Solutions, and Data Solutions.",
}

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />

      <section className="section-padding">
        <div className="container-custom space-y-28">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </section>

      <CTA />
    </>
  )
}
