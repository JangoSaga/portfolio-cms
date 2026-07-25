import Link from 'next/link'
import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '@/lib/profile'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-slate-800/70">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <Link
            href="/"
            className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-100"
          >
            {profile.shortName}
          </Link>
          <p className="mt-2 max-w-xs text-sm text-slate-500">
            Built with Next.js, Tailwind and a GitHub-synced project pipeline.
          </p>
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          <div className="flex items-center gap-4">
            <a
              href={profile.socials.email}
              aria-label="Email"
              className="flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-emerald-300"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-emerald-300"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-emerald-300"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
          <p className="text-xs text-slate-600">
            © {year} {profile.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
