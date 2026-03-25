// src/components/services/ServicesHero.tsx
export default function ServicesHero() {
  return (
    <section className="relative pt-36 pb-20 hero-gradient grid-bg overflow-hidden">
      <div className="absolute bottom-1/3 left-1/3 w-80 h-80 bg-accent/8 rounded-full blur-3xl pointer-events-none" />
      <div className="container-custom relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="w-6 h-px bg-accent" />
            <span className="text-accent text-xs font-mono font-medium uppercase tracking-widest">
              What We Offer
            </span>
            <span className="w-6 h-px bg-accent" />
          </div>
          <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl text-white leading-tight mb-6">
            Four Pillars of
            <br />
            <span className="gradient-text">Expertise</span>
          </h1>
          <p className="text-white/55 text-xl leading-relaxed">
            From pixel-perfect interfaces to intelligent data systems — we cover
            the full technology spectrum so you only need one partner.
          </p>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-surface to-transparent" />
    </section>
  )
}
