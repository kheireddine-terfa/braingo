'use client'
// src/components/layout/Navbar.tsx
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const isActivePath = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-surface/90 backdrop-blur-md border-b border-white/5 py-3'
          : 'bg-transparent py-5',
      )}
    >
      <div className="container-custom flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group">
          <span className="inline-flex items-center  ring-1 ring-black/10 shadow-sm transition-transform duration-200 group-hover:scale-[1.01]">
            <Image
              src="/logo-w.svg"
              alt="Braingo"
              width={112}
              height={39}
              className="h-10 w-auto"
              priority
            />
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = isActivePath(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-lg',
                  isActive ? 'text-accent' : 'text-white/60 hover:text-white',
                )}
              >
                {isActive && (
                  <span className="absolute inset-0 bg-white/5 rounded-lg" />
                )}
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/contact"
            className="px-5 py-2 text-sm font-semibold font-display bg-accent text-surface rounded-lg hover:bg-accent-dark transition-colors duration-200 shadow-glow-accent"
          >
            Start a Project
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white/70 hover:text-white transition-colors"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          id="mobile-nav"
          className="md:hidden bg-surface-1 border-t border-white/5 py-4"
        >
          <div className="container-custom flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = isActivePath(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'px-4 py-3 text-sm font-medium rounded-lg transition-colors',
                    isActive
                      ? 'bg-white/5 text-accent'
                      : 'text-white/60 hover:text-white hover:bg-white/5',
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 px-4 py-3 text-sm font-semibold font-display bg-accent text-surface rounded-lg text-center"
            >
              Start a Project
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
