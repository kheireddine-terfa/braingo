// src/components/services/ServiceCard.tsx
import { Globe, Code2, Brain, BarChart3, Check } from 'lucide-react'
import type { Service } from '@/types'

const iconMap: Record<string, React.ElementType> = {
  Globe,
  Code2,
  Brain,
  BarChart3,
}

interface ServiceCardProps {
  service: Service
  index: number
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = iconMap[service.icon] ?? Globe
  const isEven = index % 2 === 0

  return (
    <div
      id={service.id}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${
        !isEven ? 'lg:flex lg:flex-row-reverse' : ''
      }`}
    >
      {/* Visual Block */}
      <div
        className={`relative rounded-3xl p-10 bg-linear-to-br ${service.color} border border-white/8 flex items-center justify-center min-h-64 overflow-hidden`}
      >
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="relative z-10 text-center">
          <div className="w-20 h-20 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
            <Icon size={40} className="text-white" strokeWidth={1.2} />
          </div>
          <h3 className="font-display font-bold text-white text-2xl">
            {service.title}
          </h3>
        </div>
      </div>

      {/* Text Block */}
      <div>
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="w-4 h-px bg-accent" />
          <span className="text-accent text-xs font-mono uppercase tracking-widest">
            0{index + 1}
          </span>
        </div>
        <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
          {service.title}
        </h2>
        <p className="text-white/55 text-lg leading-relaxed mb-8">
          {service.description}
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {service.features.map((feature) => (
            <li key={feature} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
                <Check size={11} className="text-accent" />
              </div>
              <span className="text-white/65 text-sm">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
