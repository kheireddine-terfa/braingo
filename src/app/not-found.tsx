// src/app/not-found.tsx
// import Link from 'next/link'
import Button from '@/components/ui/Button'

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center hero-gradient grid-bg">
      <div className="text-center max-w-md mx-auto px-4">
        <p className="font-mono text-accent text-sm font-medium mb-4 tracking-widest">
          404 ERROR
        </p>
        <h1 className="font-display font-bold text-7xl md:text-8xl text-white mb-4">
          Oops.
        </h1>
        <p className="text-white/50 text-lg leading-relaxed mb-8">
          This page doesn&apos;t exist — but our team does. Head back home and
          explore what we&apos;ve built.
        </p>
        <Button href="/" variant="primary" size="lg" withArrow>
          Back to Home
        </Button>
      </div>
    </section>
  )
}
