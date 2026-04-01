// src/data/team.ts
import type { TeamMember } from '@/types'

export const team: TeamMember[] = [
  {
    id: '1',
    name: 'Kheireddine Terfa',
    role: 'Software Engineer',
    bio:
      '4+ years building scalable web systems. Passionate about bridging the gap between smart engineering and beautiful UX.',
    avatar: '/images/kheireddine.png',
    socials: {
      linkedin: 'https://www.linkedin.com/in/kheireddine-terfa/',
    },
  },
  {
    id: '2',
    name: 'Abdellatif Zidane',
    role: 'IA & Data Engineer',
    bio:
      'Designs robust AI and data pipelines, from data preparation to model deployment. Focused on reliable NLP solutions and measurable product impact.',
    avatar: '/images/abdellatif.png',
    socials: {
      linkedin: 'https://www.linkedin.com/in/abdellatif-zidane-b65170264/',
    },
  },
  {
    id: '3',
    name: 'Ziad Hemmar',
    role: 'Security & Network Engineer',
    bio:
      'Builds and secures network infrastructure end to end. Specializes in hardening systems, monitoring threats, and maintaining resilient operations.',
    avatar: '/images/ziad.png',
    socials: {
      linkedin: 'https://www.linkedin.com/in/ziad-hemmar-377249384/',
    },
  },
  {
    id: '4',
    name: 'Sara Mekki',
    role: 'UI/UX Designer',
    bio:
      'Designs interfaces that feel inevitable. Combines user research with a sharp aesthetic sense to create experiences people love.',
    avatar: '/images/team-generic.svg',
    socials: {
      linkedin: 'https://linkedin.com',
    },
  },
]
