import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ExternalLink, Github, GitFork, Star } from 'lucide-react'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Markdown } from '@/components/markdown'
import { SkillIcon } from '@/components/skill-icon'
import { getProject, getProjects } from '@/lib/github'

export const revalidate = 3600
// Allow repos added after the last build to render on first request.
export const dynamicParams = true

export async function generateStaticParams() {
  const projects = await getProjects()
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) return { title: 'Project not found' }
  return {
    title: project.title,
    description: project.tagline,
    openGraph: {
      title: project.title,
      description: project.tagline,
      images: [project.cover],
    },
  }
}

function formatDate(iso: string) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return null
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) notFound()

  const updated = formatDate(project.updatedAt)

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-4xl px-5 pb-24 pt-10 md:px-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-emerald-300"
        >
          <ArrowLeft className="h-4 w-4" />
          All projects
        </Link>

        <header className="mt-8 space-y-5">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            {project.language && (
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {project.language}
              </span>
            )}
            {project.stars > 0 && (
              <span className="inline-flex items-center gap-1">
                <Star className="h-3.5 w-3.5" /> {project.stars}
              </span>
            )}
            {project.forks > 0 && (
              <span className="inline-flex items-center gap-1">
                <GitFork className="h-3.5 w-3.5" /> {project.forks}
              </span>
            )}
            {updated && <span>Updated {updated}</span>}
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {project.title}
          </h1>
          <p className="max-w-2xl text-base leading-7 text-slate-400">{project.tagline}</p>

          {project.stack.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-800 bg-slate-900/60 px-2.5 py-1 text-xs text-slate-300"
                >
                  <SkillIcon skill={s} size={16} />
                  {s}
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-1">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-emerald-950 transition-colors hover:bg-emerald-400"
              >
                <ExternalLink className="h-4 w-4" />
                Live demo
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
            >
              <Github className="h-4 w-4" />
              View source
            </a>
          </div>
        </header>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-slate-800">
          <Image
            src={project.cover}
            alt={project.title}
            fill
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <article className="mt-10">
          {project.body ? (
            <Markdown content={project.body} rawBase={project.rawBase} repoUrl={project.repoUrl} />
          ) : (
            <p className="text-slate-400">
              {project.description}{' '}
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="text-emerald-300 hover:underline"
              >
                Read more on GitHub →
              </a>
            </p>
          )}
        </article>
      </main>
      <Footer />
    </>
  )
}
