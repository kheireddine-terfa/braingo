// src/components/contact/ContactInfo.tsx
import { Mail, MapPin, Clock, MessageCircle } from 'lucide-react'

const info = [
  {
    icon: Mail,
    label: 'Email Us',
    value: 'contact@braingo.net',
    href: 'mailto:contact@braingo.net',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Algiers, Algeria',
    href: null,
  },
  {
    icon: Clock,
    label: 'Response Time',
    value: 'Within 24 hours',
    href: null,
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+213 XX XX XX XX',
    href: 'https://wa.me/213XXXXXXXX',
  },
]

export default function ContactInfo() {
  return (
    <div className="space-y-4">
      <h3 className="font-display font-bold text-white text-2xl mb-6">
        Contact Information
      </h3>
      {info.map(({ icon: Icon, label, value, href }) => (
        <div
          key={label}
          className="flex items-start gap-4 p-4 rounded-xl bg-surface-2 border border-white/8"
        >
          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
            <Icon size={18} className="text-accent" strokeWidth={1.5} />
          </div>
          <div>
            <p className="text-white/40 text-xs font-mono mb-0.5">{label}</p>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white text-sm font-medium hover:text-accent transition-colors"
              >
                {value}
              </a>
            ) : (
              <p className="text-white text-sm font-medium">{value}</p>
            )}
          </div>
        </div>
      ))}

      {/* Availability */}
      <div className="mt-6 p-4 rounded-xl border border-accent/20 bg-accent/5">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-accent text-xs font-mono font-medium">
            Available for new projects
          </span>
        </div>
        <p className="text-white/50 text-xs leading-relaxed">
          We currently have capacity for new clients. Reach out and let&apos;s
          talk about how we can help.
        </p>
      </div>
    </div>
  )
}
