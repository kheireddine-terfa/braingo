// src/components/contact/ContactHero.tsx
export default function ContactHero() {
  return (
    <section className="relative pt-36 pb-20 hero-gradient grid-bg overflow-hidden">
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-accent/8 rounded-full blur-3xl pointer-events-none" />
      <div className="container-custom relative z-10">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="w-6 h-px bg-accent" />
            <span className="text-accent text-xs font-mono font-medium uppercase tracking-widest">
              Get In Touch
            </span>
          </div>
          <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl text-white leading-tight mb-6">
            Let&apos;s start
            <br />
            <span className="gradient-text">something great</span>
          </h1>
          <p className="text-white/55 text-xl leading-relaxed">
            Have a project in mind or just want to explore what&apos;s possible?
            Fill out the form and we&apos;ll get back to you within 24 hours.
          </p>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-surface to-transparent" />
    </section>
  )
}
