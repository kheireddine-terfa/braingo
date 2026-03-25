// src/components/about/AboutHero.tsx
export default function AboutHero() {
  return (
    <section className="relative pt-36 pb-20 hero-gradient grid-bg overflow-hidden">
      <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-brand-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="container-custom relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="w-6 h-px bg-accent" />
            <span className="text-accent text-xs font-mono font-medium uppercase tracking-widest">
              Our Story
            </span>
          </div>
          <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl text-white leading-tight mb-6">
            Built by builders,
            <br />
            <span className="gradient-text">for builders.</span>
          </h1>
          <p className="text-white/55 text-xl leading-relaxed">
            Braingo was founded with a single belief: that every business
            deserves access to world-class technology. We&apos;re a team of
            engineers, designers, and data scientists who love building things
            that matter.
          </p>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-surface to-transparent" />
    </section>
  )
}
