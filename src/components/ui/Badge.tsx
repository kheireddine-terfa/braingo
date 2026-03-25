// src/components/ui/Badge.tsx
import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'accent' | 'outline'
  className?: string
}

export default function Badge({
  children,
  variant = 'default',
  className,
}: BadgeProps) {
  const base =
    'inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-mono font-medium tracking-wide'

  const variants = {
    default: 'border border-white/10 bg-white/5 text-white/55',
    accent: 'border border-accent/30 bg-accent/12 text-accent',
    outline: 'border border-white/20 text-white/70',
  }

  return <span className={cn(base, variants[variant], className)}>{children}</span>
}
