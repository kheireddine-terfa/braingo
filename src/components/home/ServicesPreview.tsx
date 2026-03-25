// src/components/home/ServicesPreview.tsx
import Link from 'next/link'
import { Globe, Code2, Brain, BarChart3, ArrowRight } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'

const iconMap: Record<string, React.ElementType> = {
  Globe,
  Code2,
  Brain,
  BarChart3,
}

const previewServices = [
  {
    icon: 'Globe',
    title: 'Digital Solutions',
    description:
      'Stunning websites and web apps that convert visitors into customers.',
    color: 'from-brand-500/20 to-brand-700/10',
    border: 'border-brand-700/30',
    iconColor: 'text-brand-400',
  },
  {
    icon: 'Code2',
    title: 'Software Solutions',
    description:
      'Scalable, maintainable software systems engineered to grow with you.',
    color: 'from-violet-500/15 to-purple-700/10',
    border: 'border-violet-700/30',
    iconColor: 'text-violet-400',
  },
  {
    icon: 'Brain',
    title: 'AI Solutions',
    description:
      'Integrate cutting-edge AI to automate, predict, and personalize.',
    color: 'from-accent/15 to-brand-400/10',
    border: 'border-accent/20',
    iconColor: 'text-accent',
  },
  {
    icon: 'BarChart3',
    title: 'Data Solutions',
    description:
      'Turn raw data into actionable intelligence with powerful pipelines.',
    color: 'from-emerald-500/15 to-teal-700/10',
    border: 'border-emerald-700/30',
    iconColor: 'text-emerald-400',
  },
]

export default function ServicesPreview() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <SectionHeading
          eyebrow="What We Do"
          title="Solutions Built for the"
          highlight="Modern World"
          description="We bring together four pillars of expertise to deliver complete digital transformation."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-16">
          {previewServices.map((service) => {
            const Icon = iconMap[service.icon]
            return (
              <div
                key={service.title}
                className={`relative rounded-2xl p-6 bg-linear-to-br ${service.color} border ${service.border} group hover:scale-[1.02] transition-transform duration-300`}
              >
                <div className={`${service.iconColor} mb-4`}>
                  <Icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="font-display font-bold text-white text-lg mb-2">
                  {service.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-accent text-sm font-medium hover:gap-3 transition-all duration-200"
          >
            Explore all services <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )
}
