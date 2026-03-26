// src/data/team.ts
import type { TeamMember } from '@/types'

export const team: TeamMember[] = [
  {
    id: '1',
    name: 'Kheireddine Terfa',
    role: 'CEO & Full-Stack Engineer',
    bio:
      '4+ years building scalable web systems. Passionate about bridging the gap between smart engineering and beautiful UX.',
    avatar: '/images/kheireddine.png',
    socials: {
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
    },
  },
  {
    id: '2',
    name: 'Abdellatif Zidane',
    role: 'IA & Data Engineer',
    bio:
      'PhD in Machine Learning. Specializes in NLP and computer vision. Built AI products used by thousands across MENA.',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format',
    socials: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
    },
  },
  {
    id: '3',
    name: 'Ziad Hemmar',
    role: 'Security & Network Engineer',
    bio:
      'Expert in big data pipelines and BI dashboards. Loves turning messy datasets into clean insights that drive decisions.',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format',
    socials: {
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
    },
  },
  {
    id: '4',
    name: 'Sara Mekki',
    role: 'UI/UX Designer',
    bio:
      'Designs interfaces that feel inevitable. Combines user research with a sharp aesthetic sense to create experiences people love.',
    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&auto=format',
    socials: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
    },
  },
]
