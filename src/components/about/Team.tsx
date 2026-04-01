// src/components/about/Team.tsx
import Image from 'next/image'
import SectionHeading from '@/components/ui/SectionHeading'
import { team } from '@/data/team'

export default function Team() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <SectionHeading
          eyebrow="The Team"
          title="The minds behind"
          highlight=" Braingo"
          description="A passionate team of specialists committed to delivering excellence."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <div
              key={member.id}
              className="group relative isolate flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-surface-1 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_12px_30px_rgba(0,0,0,0.22)]"
            >
              <div className="relative h-80 shrink-0 overflow-hidden sm:h-64">
                <Image
                  src={member.avatar}
                  alt={member.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className={`object-cover ${
                    member.id === '1'
                      ? 'object-[center_0%]'
                      : 'object-[center_10%]'
                  } transform-[translateZ(0)] will-change-transform transition-transform duration-500 group-hover:scale-[1.03]`}
                />
                <div className="absolute inset-0 bg-linear-to-t from-surface-1 via-transparent to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-surface-1" />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold leading-tight text-white">
                  {member.name}
                </h3>
                <p className="mb-3 text-xs font-mono text-accent">
                  {member.role}
                </p>

                <div className="flex-1">
                  <p className="text-sm leading-relaxed text-white/50">
                    {member.bio}
                  </p>
                </div>

                <div className="mt-5 h-px w-full bg-linear-to-r from-transparent via-white/12 to-transparent" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
