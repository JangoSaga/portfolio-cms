import { Github, GitBranch, Star, Users, Activity } from 'lucide-react'
import type { GitHubStats } from '@/lib/types'
import { profile } from '@/lib/profile'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'

// Pre-validated categorical order (dark steps), assigned to languages by size.
// Passes CVD + normal-vision gates against the site surface (see dataviz validator).
const LANG_COLORS = ['#3987e5', '#d95926', '#199e70', '#c98500', '#d55181', '#008300']

// Single-hue green sequential ramp for the contribution heatmap (level 0–4).
const LEVEL_COLORS = ['#12161d', '#0e4429', '#006d32', '#26a641', '#39d353']

function StatTile({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Github
  label: string
  value: number | string
}) {
  return (
    <div className="glass flex items-center gap-3 rounded-xl p-4">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-emerald-500/10 text-emerald-300">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="text-xl font-semibold text-white">{value}</p>
        <p className="truncate text-xs text-slate-500">{label}</p>
      </div>
    </div>
  )
}

function LanguageBar({ languages }: { languages: GitHubStats['languages'] }) {
  const total = languages.reduce((sum, l) => sum + l.value, 0)
  if (!total) return null
  const withPct = languages.map((l, i) => ({
    ...l,
    pct: (l.value / total) * 100,
    color: LANG_COLORS[i % LANG_COLORS.length],
  }))

  return (
    <div className="glass h-full rounded-2xl p-5 sm:p-6">
      <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-white">
        Language mix
      </h3>
      <p className="mt-1 text-xs text-slate-500">Across featured repositories</p>

      {/* stacked bar with 2px surface gaps between fills (secondary encoding) */}
      <div className="mt-5 flex h-3 w-full gap-0.5 overflow-hidden rounded-full">
        {withPct.map((l) => (
          <div
            key={l.name}
            title={`${l.name} · ${l.pct.toFixed(1)}%`}
            style={{ width: `${l.pct}%`, backgroundColor: l.color }}
            className="h-full first:rounded-l-full last:rounded-r-full"
          />
        ))}
      </div>

      {/* legend with direct labels — identity never by color alone */}
      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 sm:gap-x-5">
        {withPct.map((l) => (
          <li key={l.name} className="flex min-w-0 items-center gap-2 text-xs">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: l.color }}
            />
            <span className="truncate text-slate-300">{l.name}</span>
            <span className="shrink-0 text-slate-500">{l.pct.toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function ContributionHeatmap({
  contributions,
}: {
  contributions: NonNullable<GitHubStats['contributions']>
}) {
  return (
    <div className="glass h-full overflow-hidden rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-white">
            Contributions
          </h3>
          <p className="mt-1 text-xs text-slate-500">Last 12 months</p>
        </div>
        <p className="text-sm text-slate-400">
          <span className="font-semibold text-emerald-300">
            {contributions.total.toLocaleString()}
          </span>{' '}
          total
        </p>
      </div>

      {/* 53 week-columns never fit a phone: scroll horizontally, bleeding to
          the card edges so the clipped column reads as scrollable. */}
      <div className="-mx-5 mt-5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
        <div className="flex w-max gap-[3px]">
          {contributions.weeks.map((week, wi) => (
            <div key={wi} className="flex shrink-0 flex-col gap-[3px]">
              {week.map((day) => (
                <span
                  key={day.date}
                  title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`}
                  className="h-[11px] w-[11px] rounded-[2px]"
                  style={{ backgroundColor: LEVEL_COLORS[day.level] }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-end gap-1.5 text-[10px] text-slate-500">
        <span>Less</span>
        {LEVEL_COLORS.map((c, i) => (
          <span
            key={i}
            className="h-[11px] w-[11px] shrink-0 rounded-[2px]"
            style={{ backgroundColor: c }}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  )
}

export default function GitHubStats({ stats }: { stats: GitHubStats }) {
  const hasLanguages = stats.languages.length > 0

  return (
    <section id="github" className="scroll-mt-24 border-t border-slate-800/60 py-16 md:py-24">
      <div className="space-y-10">
        <SectionHeading
          eyebrow="GitHub"
          title="Activity, live from my profile."
          subtitle="Pulled directly from the GitHub API and refreshed automatically."
        />

        <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatTile icon={GitBranch} label="Public repos" value={stats.publicRepos || '—'} />
          <StatTile icon={Star} label="Total stars" value={stats.totalStars || '—'} />
          <StatTile icon={Users} label="Followers" value={stats.followers || '—'} />
          <StatTile
            icon={Activity}
            label="Contributions (year)"
            value={stats.contributions?.total.toLocaleString() || '—'}
          />
        </Reveal>

        {/* min-w-0: without it the grid track sizes to the heatmap's intrinsic
            width (53 columns) and pushes the whole page past the viewport. */}
        <div className="grid gap-4 lg:grid-cols-2">
          {hasLanguages && (
            <Reveal className="min-w-0">
              <LanguageBar languages={stats.languages} />
            </Reveal>
          )}
          {stats.contributions && (
            <Reveal delay={0.08} className="min-w-0">
              <ContributionHeatmap contributions={stats.contributions} />
            </Reveal>
          )}
        </div>

        <Reveal>
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-emerald-300 hover:text-emerald-200"
          >
            <Github className="h-4 w-4" />
            View full profile on GitHub
          </a>
        </Reveal>
      </div>
    </section>
  )
}
