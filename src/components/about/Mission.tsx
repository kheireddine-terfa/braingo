// src/components/about/Mission.tsx
import { Target, Lightbulb, Shield, Zap } from 'lucide-react'

const values = [
  {
    icon: Target,
    title: 'Impact-Driven',
    description:
      'Every line of code we write serves a purpose. We measure success by the real-world impact our solutions create for your business.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation First',
    description:
      'We stay ahead of the curve, always exploring new technologies so our clients benefit from the best tools available.',
  },
  {
    icon: Shield,
    title: 'Reliability',
    description:
      "We build systems that don't just work on launch day — they keep working at scale, under load, years from now.",
  },
  {
    icon: Zap,
    title: 'Speed & Quality',
    description:
      "We believe you shouldn't have to choose between moving fast and building well. Our process is designed for both.",
  },
]

export default function Mission() {
  return (
    <section className="section-padding bg-surface-1">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Mission */}
          <div>
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="w-6 h-px bg-accent" />
              <span className="text-accent text-xs font-mono font-medium uppercase tracking-widest">
                Our Mission
              </span>
            </div>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white leading-tight mb-6">
              We make technology{' '}
              <span className="gradient-text">work for you</span>
            </h2>
            <p className="text-white/55 text-lg leading-relaxed mb-6">
              Braingo exists to help businesses of all sizes unlock the power of
              modern technology. Whether you need a sleek website, a robust
              backend, an intelligent AI assistant, or a data pipeline — we
              build it with precision and care.
            </p>
            <p className="text-white/55 text-lg leading-relaxed">
              We are based in Algeria but work with clients globally, bringing
              North African talent and global standards to every project.
            </p>
          </div>

          {/* Right: Values */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="p-6 rounded-2xl bg-surface-2 border border-white/8 hover:border-accent/20 transition-colors duration-300"
              >
                <Icon
                  size={22}
                  className="text-accent mb-3"
                  strokeWidth={1.5}
                />
                <h3 className="font-display font-semibold text-white mb-2">
                  {title}
                </h3>
                <p className="text-white/45 text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
