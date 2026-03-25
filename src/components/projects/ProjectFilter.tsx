'use client'
// src/components/projects/ProjectFilter.tsx
import { useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Code2 } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import { projects } from '@/data/projects'
import type { Project } from '@/types'

type Category = 'all' | Project['category']

const categories: { label: string; value: Category }[] = [
  { label: 'All', value: 'all' },
  { label: 'Web', value: 'web' },
  { label: 'Software', value: 'software' },
  { label: 'Mobile', value: 'mobile' },
  { label: 'AI', value: 'ai' },
  { label: 'Data', value: 'data' },
]

export default function ProjectFilter() {
  const [active, setActive] = useState<Category>('all')
  const categoryCounts = projects.reduce(
    (acc, project) => {
      acc[project.category] += 1
      return acc
    },
    { web: 0, software: 0, mobile: 0, ai: 0, data: 0 },
  )

  const filtered =
    active === 'all' ? projects : projects.filter((p) => p.category === active)

  return (
    <div>
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-12">
        {categories.map((cat) => (
          <button
            key={cat.value}
            type="button"
            onClick={() => setActive(cat.value)}
            aria-pressed={active === cat.value}
            className={`px-5 py-2 rounded-xl text-sm font-medium font-display transition-all duration-200 ${
              active === cat.value
                ? 'bg-accent text-surface shadow-glow-accent'
                : 'bg-white/5 text-white/50 hover:text-white hover:bg-white/10 border border-white/8'
            }`}
          >
            {cat.label} (
            {cat.value === 'all' ? projects.length : categoryCounts[cat.value]})
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project) => (
          <div
            key={project.id}
            className="group rounded-2xl overflow-hidden bg-surface-1 border border-white/8 hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
          >
            {/* Image */}
            <div className="relative h-48 overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-linear-to-t from-surface-1 via-transparent to-transparent" />

              {/* Hover overlay with links */}
              <div className="absolute inset-0 bg-surface/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-accent text-surface text-xs font-semibold font-display rounded-lg flex items-center gap-1.5"
                  >
                    Live <ArrowUpRight size={12} />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-white/10 text-white text-xs font-semibold font-display rounded-lg flex items-center gap-1.5 backdrop-blur-sm"
                  >
                    Code <Code2 size={12} />
                  </a>
                )}
              </div>

              {/* Category badge */}
              <div className="absolute top-3 left-3">
                <Badge variant="accent">{project.category.toUpperCase()}</Badge>
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              <div className="flex flex-wrap gap-1.5 mb-3">
                {project.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="default">
                    {tag}
                  </Badge>
                ))}
                {project.tags.length > 3 && (
                  <Badge variant="default">+{project.tags.length - 3}</Badge>
                )}
              </div>
              <h3 className="font-display font-bold text-white text-lg mb-2">
                {project.title}
              </h3>
              <p className="text-white/45 text-sm leading-relaxed line-clamp-3">
                {project.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-white/30 font-mono text-sm">
          No projects found in this category.
        </div>
      )}
    </div>
  )
}
