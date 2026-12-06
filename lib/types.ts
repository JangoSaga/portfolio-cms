// Shared types for the autonomous project sync.

export type Project = {
  /** URL-safe id used for /projects/[slug]. */
  slug: string
  title: string
  tagline: string
  /** Repo description, falls back to tagline. */
  description: string
  stack: string[]
  cover: string
  demo?: string
  repoUrl: string
  featured: boolean
  order: number
  stars: number
  forks: number
  language: string | null
  topics: string[]
  updatedAt: string
  /** README markdown with the frontmatter block stripped. */
  body: string
  /** https://raw.githubusercontent.com/{owner}/{repo}/{branch} — for resolving relative README assets. */
  rawBase: string
  source: 'github' | 'fallback'
}
