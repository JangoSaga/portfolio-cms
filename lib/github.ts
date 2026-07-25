import { cache } from 'react'
import matter from 'gray-matter'
import { profile } from './profile'
import { fallbackProjects } from './projects.fallback'
import type { ContributionDay, GitHubStats, Project } from './types'

// ---------------------------------------------------------------------------
// Autonomous project sync.
//
// A repo appears on the portfolio ONLY if its README begins with a frontmatter
// block containing `portfolio: true`. Everything is fetched at build/ISR time
// (see `revalidate` on the pages), so pushing a tagged repo updates the site on
// the next regeneration — no manual edits, no redeploy.
//
// Marker format (top of README.md):
//   ---
//   portfolio: true
//   title: FloodWatch
//   tagline: ML-powered flood prediction platform
//   stack: [Python, PyTorch, Next.js]
//   cover: docs/cover.png        # repo path or absolute URL
//   demo: https://...            # optional
//   featured: true               # optional
//   order: 1                     # optional
//   ---
// ---------------------------------------------------------------------------

const API = 'https://api.github.com'
const USER = profile.githubUsername
const REVALIDATE = 3600 // seconds

function headers(raw = false): HeadersInit {
  const h: Record<string, string> = {
    Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  }
  const token = process.env.GITHUB_TOKEN
  if (token) h.Authorization = `Bearer ${token}`
  return h
}

type Repo = {
  name: string
  full_name: string
  html_url: string
  description: string | null
  homepage: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  topics: string[]
  fork: boolean
  archived: boolean
  default_branch: string
  pushed_at: string
  updated_at: string
}

function coerceStack(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((v) => String(v).trim()).filter(Boolean)
  if (typeof value === 'string')
    return value
      .split(',')
      .map((v) => v.trim())
      .filter(Boolean)
  return []
}

function resolveCover(cover: unknown, rawBase: string, repo: Repo): string {
  const raw = typeof cover === 'string' ? cover.trim() : ''
  if (raw) {
    if (/^https?:\/\//i.test(raw)) return raw
    return `${rawBase}/${raw.replace(/^\.?\//, '')}`
  }
  // Sensible default: GitHub's auto-generated social preview image.
  return `https://opengraph.githubassets.com/1/${repo.full_name}`
}

async function fetchRepos(): Promise<Repo[]> {
  const res = await fetch(
    `${API}/users/${USER}/repos?per_page=100&sort=pushed&type=owner`,
    { headers: headers(), next: { revalidate: REVALIDATE, tags: ['github'] } },
  )
  if (!res.ok) throw new Error(`repos ${res.status}`)
  return (await res.json()) as Repo[]
}

async function fetchReadme(repo: Repo): Promise<string | null> {
  const res = await fetch(`${API}/repos/${repo.full_name}/readme`, {
    headers: headers(true),
    next: { revalidate: REVALIDATE, tags: ['github'] },
  })
  if (!res.ok) return null
  return res.text()
}

async function fetchLanguages(repo: Repo): Promise<Record<string, number>> {
  try {
    const res = await fetch(`${API}/repos/${repo.full_name}/languages`, {
      headers: headers(),
      next: { revalidate: REVALIDATE, tags: ['github'] },
    })
    if (!res.ok) return {}
    return (await res.json()) as Record<string, number>
  } catch {
    return {}
  }
}

function toProject(repo: Repo, readme: string): Project | null {
  let parsed
  try {
    parsed = matter(readme)
  } catch {
    return null
  }
  const fm = parsed.data as Record<string, unknown>
  if (fm.portfolio !== true) return null

  const rawBase = `https://raw.githubusercontent.com/${repo.full_name}/${repo.default_branch}`
  const title = (typeof fm.title === 'string' && fm.title) || repo.name
  const tagline =
    (typeof fm.tagline === 'string' && fm.tagline) ||
    repo.description ||
    'A project by ' + profile.name
  const stack = coerceStack(fm.stack)
  const demo =
    (typeof fm.demo === 'string' && fm.demo) || repo.homepage || undefined

  return {
    slug: typeof fm.slug === 'string' && fm.slug ? fm.slug : repo.name.toLowerCase(),
    title,
    tagline,
    description: repo.description || tagline,
    stack: stack.length ? stack : repo.language ? [repo.language] : [],
    cover: resolveCover(fm.cover, rawBase, repo),
    demo: demo || undefined,
    repoUrl: repo.html_url,
    featured: fm.featured === true,
    order: typeof fm.order === 'number' ? fm.order : 999,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    language: repo.language,
    topics: repo.topics || [],
    updatedAt: repo.pushed_at || repo.updated_at,
    body: parsed.content.trim(),
    rawBase,
    source: 'github',
  }
}

// One network sweep, memoized per request. Returns the portfolio-tagged repos
// alongside their raw Repo objects (needed for language aggregation).
const sync = cache(async (): Promise<{ projects: Project[]; repos: Repo[] }> => {
  if (!process.env.GITHUB_TOKEN) {
    // Unauthenticated works too (60/hr) but we warn once for visibility.
    console.warn('[github] GITHUB_TOKEN not set — using unauthenticated API (60 req/hr).')
  }
  try {
    const repos = (await fetchRepos()).filter((r) => !r.fork && !r.archived)
    const readmes = await Promise.all(
      repos.map((r) => fetchReadme(r).catch(() => null)),
    )
    const pairs = repos
      .map((repo, i) => ({ repo, readme: readmes[i] }))
      .filter((p): p is { repo: Repo; readme: string } => Boolean(p.readme))

    const projects: Project[] = []
    const matchedRepos: Repo[] = []
    for (const { repo, readme } of pairs) {
      const project = toProject(repo, readme)
      if (project) {
        projects.push(project)
        matchedRepos.push(repo)
      }
    }

    projects.sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1
      if (a.order !== b.order) return a.order - b.order
      return +new Date(b.updatedAt) - +new Date(a.updatedAt)
    })

    if (!projects.length) return { projects: fallbackProjects, repos: [] }
    return { projects, repos: matchedRepos }
  } catch (err) {
    console.error('[github] sync failed, using fallback projects:', err)
    return { projects: fallbackProjects, repos: [] }
  }
})

async function fetchContributions(): Promise<GitHubStats['contributions']> {
  const token = process.env.GITHUB_TOKEN
  if (!token) return undefined
  const query = `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}}}`
  try {
    const res = await fetch(`${API}/graphql`, {
      method: 'POST',
      headers: { ...headers(), 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables: { login: USER } }),
      next: { revalidate: REVALIDATE, tags: ['github'] },
    })
    if (!res.ok) return undefined
    const json = await res.json()
    const cal = json?.data?.user?.contributionsCollection?.contributionCalendar
    if (!cal) return undefined
    const level = (c: number): ContributionDay['level'] =>
      c === 0 ? 0 : c < 3 ? 1 : c < 6 ? 2 : c < 10 ? 3 : 4
    const weeks: ContributionDay[][] = cal.weeks.map((w: any) =>
      w.contributionDays.map((d: any) => ({
        date: d.date,
        count: d.contributionCount,
        level: level(d.contributionCount),
      })),
    )
    return { total: cal.totalContributions, weeks }
  } catch {
    return undefined
  }
}

// ---------------------------------------------------------------------------
// Public API — call these from Server Components.
// ---------------------------------------------------------------------------

export const getProjects = cache(async (): Promise<Project[]> => {
  return (await sync()).projects
})

export const getProject = cache(
  async (slug: string): Promise<Project | undefined> => {
    return (await sync()).projects.find((p) => p.slug === slug)
  },
)

export const getGitHubStats = cache(async (): Promise<GitHubStats> => {
  const { projects, repos } = await sync()
  const totalStars = projects.reduce((sum, p) => sum + p.stars, 0)

  let followers = 0
  let publicRepos = 0
  let avatarUrl: string | undefined
  try {
    const res = await fetch(`${API}/users/${USER}`, {
      headers: headers(),
      next: { revalidate: REVALIDATE, tags: ['github'] },
    })
    if (res.ok) {
      const u = await res.json()
      followers = u.followers ?? 0
      publicRepos = u.public_repos ?? 0
      avatarUrl = u.avatar_url
    }
  } catch {
    /* non-fatal */
  }

  // Aggregate languages across the portfolio repos.
  const langTotals: Record<string, number> = {}
  const langResults = await Promise.all(repos.map((r) => fetchLanguages(r)))
  for (const result of langResults) {
    for (const [name, bytes] of Object.entries(result)) {
      langTotals[name] = (langTotals[name] || 0) + bytes
    }
  }
  const languages = Object.entries(langTotals)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6)

  const contributions = await fetchContributions()

  return {
    totalStars,
    featuredRepoCount: projects.length,
    followers,
    publicRepos,
    avatarUrl,
    languages,
    contributions,
  }
})
