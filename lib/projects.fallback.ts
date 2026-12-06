import type { Project } from './types'

// Safety net: rendered only when the GitHub API is unreachable or returns no
// portfolio-tagged repos (e.g. missing token, rate limit, network error).
// The live site normally replaces these with synced repos.
// Content mirrors the Projects section of the CV.
function fallback(
  p: Pick<Project, 'slug' | 'title' | 'tagline' | 'description' | 'stack' | 'language' | 'topics'> & {
    repo: string
    order: number
  },
): Project {
  const { repo, order, ...rest } = p
  return {
    ...rest,
    cover: `https://opengraph.githubassets.com/1/JangoSaga/${repo}`,
    demo: undefined,
    repoUrl: `https://github.com/JangoSaga/${repo}`,
    featured: true,
    order,
    stars: 0,
    forks: 0,
    updatedAt: '2026-01-01T00:00:00Z',
    body: '',
    rawBase: `https://raw.githubusercontent.com/JangoSaga/${repo}/main`,
    source: 'fallback',
  }
}

export const fallbackProjects: Project[] = [
  fallback({
    slug: 'flood-watch',
    title: 'FloodWatch',
    tagline: 'ML flood prediction system',
    description:
      'XGBoost classifier on weather and reservoir data: 85.7% accuracy, 0.986 ROC-AUC, 100% recall. Predictions served via a Flask REST API, with risk for 30+ cities on interactive maps.',
    stack: ['Python', 'XGBoost', 'scikit-learn', 'pandas', 'Flask'],
    language: 'Python',
    topics: ['machine-learning', 'geospatial'],
    repo: 'flood-watch',
    order: 1,
  }),
  fallback({
    slug: 'taskflow',
    title: 'TaskFlow',
    tagline: 'Distributed job processing',
    description:
      'PostgreSQL is the source of truth and Redis holds queue state; job and outbox events commit in one transaction. Workers use atomic Lua claim, lease and ack with fencing, backoff and a dead-letter queue.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    language: 'Python',
    topics: ['distributed-systems', 'redis'],
    repo: 'taskflow',
    order: 2,
  }),
  fallback({
    slug: 'ratelimiter',
    title: 'RateLimiter',
    tagline: 'Distributed API rate limiting',
    description:
      'Fixed-window, sliding-log and token-bucket limiting as single Lua scripts on Redis server time. HMAC-hashed API keys, per-key policies and 79 pytest tests including 800-call concurrency runs.',
    stack: ['Python', 'FastAPI', 'Redis', 'PostgreSQL', 'Docker'],
    language: 'Python',
    topics: ['distributed-systems', 'redis'],
    repo: 'ratelimiter',
    order: 3,
  }),
]
