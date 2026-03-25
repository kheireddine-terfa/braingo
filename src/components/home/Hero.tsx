'use client'
// src/components/home/Hero.tsx
import { Sparkles } from 'lucide-react'
import Button from '@/components/ui/Button'

const tags = ['Digital', 'Software', 'AI', 'Data']

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center hero-gradient grid-bg overflow-hidden">
      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/8 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom w-full relative z-10 pt-24 pb-16">
        <div className="max-w-5xl">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-8 backdrop-blur-sm">
            <Sparkles size={14} className="text-accent" />
            <span className="text-white/70 text-xs font-mono tracking-wide">
              Digital | Software | AI | Data
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white leading-[0.95] tracking-tight mb-6">
            We Build
            <br />
            <span className="gradient-text">Intelligent</span>
            <br />
            Digital Products
          </h1>

          <p className="text-white/55 text-lg md:text-xl leading-relaxed max-w-2xl mb-10">
            Braingo is a full-service digital agency crafting web experiences,
            software systems, AI-powered tools, and data platforms that help
            businesses move faster and smarter.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button href="/projects" variant="primary" size="lg" withArrow>
              See Our Work
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Start a Project
            </Button>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-3 mt-16">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-1.5 text-xs font-mono font-medium text-white/30 border border-white/8 rounded-full"
              >
                {tag} Solutions
              </span>
            ))}
          </div>
        </div>

        {/* Floating card - decorative */}
        <div className="hidden lg:block absolute right-4 xl:right-8 top-1/2 -translate-y-1/2 w-72">
          <div className="bg-surface-2/80 backdrop-blur-md border border-white/8 rounded-2xl p-5 glow-border">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-xs font-mono text-white/40">
                live activity
              </span>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Projects Delivered', value: '50+' },
                { label: 'AI Models Deployed', value: '12' },
                { label: 'Data Pipelines Built', value: '30+' },
                { label: 'Client Satisfaction', value: '98%' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between"
                >
                  <span className="text-xs text-white/40">{item.label}</span>
                  <span className="text-sm font-display font-bold text-accent">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-surface to-transparent pointer-events-none" />
    </section>
  )
}
