// src/components/home/CTA.tsx
import Button from '@/components/ui/Button'

export default function CTA() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="relative rounded-3xl overflow-hidden bg-linear-to-br from-brand-900 via-surface-3 to-surface-2 border border-brand-700/30 p-12 md:p-20 text-center">
          {/* Background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-accent/10 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-72 h-48 bg-brand-600/15 blur-3xl pointer-events-none" />

          {/* Grid */}
          <div className="absolute inset-0 grid-bg opacity-30" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="w-6 h-px bg-accent" />
              <span className="text-accent text-xs font-mono font-medium uppercase tracking-widest">
                Let&apos;s Work Together
              </span>
              <span className="w-6 h-px bg-accent" />
            </div>

            <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
              Have a project in mind?
              <br />
              <span className="gradient-text">Let&apos;s build it.</span>
            </h2>

            <p className="text-white/50 text-lg max-w-xl mx-auto mb-10">
              Tell us about your idea and we&apos;ll help you turn it into a
              reality — from concept to launch.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Button href="/contact" variant="primary" size="lg" withArrow>
                Start a Conversation
              </Button>
              <Button href="/services" variant="outline" size="lg">
                Explore Services
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
