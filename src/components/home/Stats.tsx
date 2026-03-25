// src/components/home/Stats.tsx
import type { Stat } from '@/types'

const stats: Stat[] = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '30+', label: 'Happy Clients' },
  { value: '4', label: 'Core Expertise Areas' },
  { value: '98%', label: 'Client Satisfaction' },
]

export default function Stats() {
  return (
    <section className="py-16 bg-surface-1 border-y border-white/5">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display font-bold text-4xl md:text-5xl gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-white/40 text-sm font-mono">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
