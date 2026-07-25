import type { Project } from './types'

// Safety net: rendered only when the GitHub API is unreachable or returns no
// portfolio-tagged repos (e.g. missing token, rate limit, network error).
// The live site normally replaces these with synced repos.
export const fallbackProjects: Project[] = [
  {
    slug: 'flood-watch',
    title: 'FloodWatch',
    tagline: 'ML-powered flood prediction platform',
    description:
      'An ML-powered flood prediction platform combining geospatial data and a polished web experience.',
    stack: ['Python', 'Next.js', 'PyTorch', 'Tailwind', 'Node.js'],
    cover: '/floodwatch-screenshot.png',
    demo: undefined,
    repoUrl: 'https://github.com/JangoSaga/flood-watch',
    featured: true,
    order: 1,
    stars: 0,
    forks: 0,
    language: 'Python',
    topics: ['machine-learning', 'geospatial'],
    updatedAt: '2025-01-01T00:00:00Z',
    body: '',
    rawBase: 'https://raw.githubusercontent.com/JangoSaga/flood-watch/main',
    source: 'fallback',
  },
  {
    slug: 'finance-tracker',
    title: 'Finance Tracker',
    tagline: 'Personal finance dashboard',
    description:
      'A personal finance dashboard for budgets, goals and category-based insights with a calm interface.',
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind'],
    cover: '/finance-tracker-screenshot.png',
    demo: 'https://finance-tracker-rosy-ten.vercel.app/',
    repoUrl: 'https://github.com/JangoSaga/finance-tracker',
    featured: true,
    order: 2,
    stars: 0,
    forks: 0,
    language: 'TypeScript',
    topics: ['finance', 'dashboard'],
    updatedAt: '2025-01-01T00:00:00Z',
    body: '',
    rawBase: 'https://raw.githubusercontent.com/JangoSaga/finance-tracker/main',
    source: 'fallback',
  },
]
