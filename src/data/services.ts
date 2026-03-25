// src/data/services.ts
import type { Service } from '@/types'

export const services: Service[] = [
  {
    id: 'digital',
    icon: 'Globe',
    title: 'Digital Solutions',
    description:
      'We craft stunning, high-performance web experiences that convert visitors into loyal customers. From landing pages to complex web apps.',
    features: [
      'Custom Website Development',
      'Progressive Web Apps (PWA)',
      'E-commerce Platforms',
      'CMS Integration',
      'SEO Optimization',
      'UI/UX Design',
    ],
    color: 'from-brand-500 to-brand-700',
  },
  {
    id: 'software',
    icon: 'Code2',
    title: 'Software Solutions',
    description:
      'End-to-end software engineering for startups and enterprises. We build scalable, maintainable systems that grow with your business.',
    features: [
      'Full-Stack Development',
      'API Design & Development',
      'Microservices Architecture',
      'Cloud Infrastructure (AWS/GCP)',
      'DevOps & CI/CD',
      'SaaS Product Development',
    ],
    color: 'from-violet-500 to-purple-700',
  },
  {
    id: 'ai',
    icon: 'Brain',
    title: 'AI Solutions',
    description:
      'Harness the power of Artificial Intelligence. We integrate cutting-edge AI into your products to automate, predict, and personalize at scale.',
    features: [
      'LLM Integration (GPT, Claude)',
      'Custom AI Model Training',
      'Chatbots & Virtual Agents',
      'Computer Vision Systems',
      'NLP & Text Analytics',
      'AI-Powered Automation',
    ],
    color: 'from-accent to-brand-400',
  },
  {
    id: 'data',
    icon: 'BarChart3',
    title: 'Data Solutions',
    description:
      'Turn raw data into actionable intelligence. We design data pipelines, dashboards, and analytics systems that empower decision-making.',
    features: [
      'Data Engineering & ETL',
      'Business Intelligence Dashboards',
      'Big Data Processing',
      'Data Warehousing',
      'Predictive Analytics',
      'Real-time Data Streaming',
    ],
    color: 'from-emerald-500 to-teal-700',
  },
]
