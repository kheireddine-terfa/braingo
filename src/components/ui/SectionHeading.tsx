// src/components/ui/SectionHeading.tsx
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  highlight?: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
  className,
}: SectionHeadingProps) {
  const titleParts = highlight ? title.split(highlight) : [title]

  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && (
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="w-6 h-px bg-accent" />
          <span className="text-accent text-xs font-mono font-medium uppercase tracking-widest">
            {eyebrow}
          </span>
          <span className="w-6 h-px bg-accent" />
        </div>
      )}
      <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-white leading-tight mb-4">
        {highlight ? (
          <>
            {titleParts[0]}
            <span className="gradient-text">{highlight}</span>
            {titleParts[1]}
          </>
        ) : (
          title
        )}
      </h2>
      {description && (
        <p className="text-white/55 text-lg leading-relaxed">{description}</p>
      )}
    </div>
  )
}
