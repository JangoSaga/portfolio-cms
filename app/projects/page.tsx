import type { Metadata } from 'next'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { ProjectCard } from '@/components/project-card'
import { Reveal } from '@/components/reveal'
import { getProjects } from '@/lib/github'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Projects synced automatically from GitHub.',
}

export default async function ProjectsPage() {
  const projects = await getProjects()

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-6xl px-5 pb-24 pt-12 md:px-8 md:pt-16">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-emerald-400/60" />
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-400">
              Projects
            </p>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Everything I&apos;ve built.
          </h1>
          <p className="max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Synced live from GitHub. Any repository tagged with the portfolio marker in its
            README shows up here automatically — no manual updates.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 3) * 0.06}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
