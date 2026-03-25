// src/components/ui/Button.tsx
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface ButtonProps {
  children: React.ReactNode
  href?: string
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  withArrow?: boolean
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

export default function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className,
  withArrow = false,
  onClick,
  type = 'button',
  disabled = false,
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-display font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-accent text-surface hover:bg-accent-dark shadow-glow-accent',
    secondary: 'bg-brand-600 text-white hover:bg-brand-700 shadow-glow-brand',
    ghost: 'text-white/70 hover:text-white hover:bg-white/5',
    outline:
      'border border-white/20 text-white hover:border-accent/50 hover:text-accent hover:bg-accent/5',
  }

  const sizes = {
    sm: 'text-sm px-4 py-2',
    md: 'text-sm px-6 py-3',
    lg: 'text-base px-8 py-4',
  }

  const classes = cn(base, variants[variant], sizes[size], className)

  const content = (
    <>
      {children}
      {withArrow && (
        <ArrowRight
          size={16}
          className="group-hover:translate-x-1 transition-transform duration-200"
        />
      )}
    </>
  )

  if (href) {
    return (
      <Link href={href} className={cn(classes, 'group')}>
        {content}
      </Link>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(classes, 'group')}
    >
      {content}
    </button>
  )
}
