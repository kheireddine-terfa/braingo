// src/types/index.ts

export interface NavLink {
  label: string
  href: string
}

export interface Service {
  id: string
  icon: string
  title: string
  description: string
  features: string[]
  color: string
}

export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  category: 'web' | 'mobile' | 'ai' | 'data' | 'software'
  image: string
  liveUrl?: string
  githubUrl?: string
  featured?: boolean
}

export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  avatar: string
  socials: {
    linkedin?: string
    github?: string
    twitter?: string
  }
}

export interface Stat {
  value: string
  label: string
}

export interface ContactFormData {
  name: string
  email: string
  company?: string
  subject: string
  message: string
  service?: string
}
