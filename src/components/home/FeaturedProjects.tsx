// src/components/home/FeaturedProjects.tsx
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import Badge from '@/components/ui/Badge'
import { projects } from '@/data/projects' // Assuming you have a projects data file

const featured = projects.filter((p) => p.featured)

export default function FeaturedProjects() {
  return (
    <section className="section-padding bg-surface-1">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <SectionHeading
            eyebrow="Our Work"
            title="Featured"
            highlight="Projects"
            description="A selection of work we're proud of."
            align="left"
          />
          <Link
            href="/projects"
            className="shrink-0 inline-flex items-center gap-2 text-accent text-sm font-medium hover:gap-3 transition-all duration-200"
          >
            View all projects <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {featured.map((project, i) => (
            <div
              key={project.id}
              className={`group relative rounded-2xl overflow-hidden bg-surface-2 border border-white/8 hover:border-white/20 transition-all duration-300 ${
                i === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              {/* Image */}
              <div
                className={`relative overflow-hidden ${
                  i === 0 ? 'h-64' : 'h-52'
                }`}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-surface-2 via-surface-2/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="default">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <h3 className="font-display font-bold text-white text-xl mb-2">
                  {project.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-accent text-xs font-mono hover:underline"
                  >
                    View Live <ArrowUpRight size={12} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
