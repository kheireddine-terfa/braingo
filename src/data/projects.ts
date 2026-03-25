// src/data/projects.ts
import type { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'neuro-crm',
    title: 'NeuroCRM',
    description:
      'An AI-powered CRM platform that predicts customer churn and automates follow-up sequences using GPT-4. Reduced churn by 34% for our client.',
    tags: ['Next.js', 'Python', 'OpenAI', 'PostgreSQL', 'Tailwind'],
    category: 'ai',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format',
    liveUrl: 'https://neurocrm.demo',
    featured: true,
  },
  {
    id: 'dataflow',
    title: 'DataFlow Analytics',
    description:
      'Real-time analytics dashboard processing 10M+ events/day. Built with a custom data pipeline and interactive visualizations for a fintech client.',
    tags: ['React', 'Apache Kafka', 'ClickHouse', 'D3.js', 'FastAPI'],
    category: 'data',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format',
    featured: true,
  },
  {
    id: 'shopvision',
    title: 'ShopVision',
    description:
      'E-commerce platform with computer vision-powered visual search. Users can snap a photo to find matching products across 2M+ SKUs.',
    tags: ['Next.js', 'TensorFlow', 'Node.js', 'MongoDB', 'AWS'],
    category: 'web',
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&auto=format',
    liveUrl: 'https://shopvision.demo',
    featured: true,
  },
  {
    id: 'medisync',
    title: 'MediSync Mobile',
    description:
      'Cross-platform mobile app for healthcare appointment scheduling with AI triage assistance. Used by 3 clinics across Algeria.',
    tags: ['React Native', 'Expo', 'Node.js', 'Redis'],
    category: 'mobile',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format',
  },
  {
    id: 'logicops',
    title: 'LogicOps Platform',
    description:
      'Internal ops platform for a logistics company — route optimization, driver tracking, and predictive maintenance powered by ML models.',
    tags: ['Vue.js', 'Django', 'ML', 'PostgreSQL', 'Docker'],
    category: 'software',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format',
  },
  {
    id: 'edubot',
    title: 'EduBot LMS',
    description:
      'AI tutoring chatbot integrated into a Learning Management System. Personalizes curriculum paths and answers student questions 24/7.',
    tags: ['Next.js', 'LangChain', 'Supabase', 'OpenAI'],
    category: 'ai',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format',
  },
]
