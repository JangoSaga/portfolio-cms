import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { Project } from '@/lib/types'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'
import { ProjectCard } from './project-card'

export default function Projects({ projects }: { projects: Project[] }) {
  // Home shows the top few; the full set lives on /projects.
  const featured = projects.slice(0, 4)

  return (
    <section id="projects" className="scroll-mt-24 border-t border-slate-800/60 py-16 md:py-24">
      <div className="space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Projects"
            title="Things I've built."
            subtitle="Synced automatically from my GitHub — new tagged repos appear here on their own."
          />
          {projects.length > featured.length && (
            <Reveal>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
              >
                View all {projects.length}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {featured.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.06}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
