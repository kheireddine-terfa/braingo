// src/app/contact/page.tsx
import type { Metadata } from 'next'
import ContactHero from '@/components/contact/ContactHero'
import ContactForm from '@/components/contact/ContactForm'
import ContactInfo from '@/components/contact/ContactInfo'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Braingo to start your project. We respond within 24 hours.',
}

export default function ContactPage() {
  return (
    <>
      <ContactHero />

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form — wider */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>

            {/* Info — narrower */}
            <div className="lg:col-span-2">
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
