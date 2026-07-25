import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Star } from 'lucide-react'
import type { Project } from '@/lib/types'

// Whole card is a single link to the dedicated project page. External links
// (demo/repo) live on that page to keep the markup valid (no nested anchors).
export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group glass flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
        <Image
          src={project.cover}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 480px"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#07090d]/80 via-transparent to-transparent" />
        {project.featured && (
          <span className="absolute left-3 top-3 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-emerald-300 backdrop-blur">
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold text-white">{project.title}</h3>
          <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 transition-colors group-hover:text-emerald-400" />
        </div>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-400">{project.tagline}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((s) => (
            <span
              key={s}
              className="rounded-md border border-slate-800 bg-slate-900/60 px-2 py-0.5 text-[11px] text-slate-300"
            >
              {s}
            </span>
          ))}
          {project.stack.length > 4 && (
            <span className="rounded-md px-2 py-0.5 text-[11px] text-slate-500">
              +{project.stack.length - 4}
            </span>
          )}
        </div>

        <div className="mt-4 flex-1" />

        <div className="flex items-center gap-4 border-t border-slate-800/70 pt-4 text-xs text-slate-500">
          {project.language && (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {project.language}
            </span>
          )}
          {project.stars > 0 && (
            <span className="inline-flex items-center gap-1">
              <Star className="h-3.5 w-3.5" />
              {project.stars}
            </span>
          )}
          <span className="ml-auto font-medium text-emerald-400 opacity-0 transition-opacity group-hover:opacity-100">
            Read more →
          </span>
        </div>
      </div>
    </Link>
  )
}
