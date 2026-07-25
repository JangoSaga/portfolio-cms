# Portfolio (self-updating)

Personal portfolio built with Next.js 16 (App Router) + Tailwind v4. Projects are
**synced automatically from GitHub** — push a repo with a portfolio marker in its
README and it appears here on the next regeneration. No manual edits, no redeploy.

## How the autonomous project sync works

A repository shows up **only if its `README.md` starts with a frontmatter block
containing `portfolio: true`.** Everything is fetched at build / ISR time
(`revalidate = 3600`, i.e. hourly), so a pushed repo appears within the hour — or
instantly if you wire up the webhook (below).

### The README marker

Put this at the very top of a repo's `README.md`:

```markdown
---
portfolio: true                 # required — without it the repo is ignored
title: FloodWatch               # optional (defaults to repo name)
tagline: ML-powered flood prediction platform
stack: [Python, PyTorch, Next.js, Tailwind]
cover: docs/cover.png           # repo path OR absolute URL (defaults to GitHub's social image)
demo: https://floodwatch.app    # optional (defaults to repo homepage)
featured: true                  # optional — pins to the top
order: 1                        # optional — manual sort within featured
slug: flood-watch               # optional (defaults to repo name, lowercased)
---

# Everything below the frontmatter is rendered as the dedicated project page.
Write your project story here in normal Markdown.
```

- **Repo list** comes from `https://github.com/JangoSaga` (set in `lib/profile.ts`).
- Forks and archived repos are skipped.
- `cover` relative paths resolve to the repo's raw content; README images/links are
  rewritten to absolute GitHub URLs automatically.
- If GitHub is unreachable or no repo is tagged, the site shows the fallback set in
  `lib/projects.fallback.ts` (never renders empty).

## Editing personal content

Everything GitHub can't know lives in **`lib/profile.ts`**: name, links, resume,
skills, work experience, and **education** (fill in the `period`/`score` fields).

## Environment

Copy `.env.example` → `.env.local`. All keys are optional; see that file for what
each unlocks. The important one is `GITHUB_TOKEN` (raises the API limit to 5000/hr
and enables the contribution graph).

## Instant updates (optional webhook)

Set `REVALIDATE_SECRET`, then add a GitHub webhook (repo or org level):

- **Payload URL:** `https://<your-site>/api/revalidate`
- **Content type:** `application/json`
- **Secret:** the same value as `REVALIDATE_SECRET`
- **Events:** just the `push` event

On push, the cached GitHub data is dropped and the next request regenerates.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (run before deploying)
```

## Architecture

- `lib/github.ts` — the sync engine (repos → README frontmatter → projects, plus
  languages and contributions). All fetches tagged `github` for on-demand revalidation.
- `lib/profile.ts` — hand-authored identity, skills, experience, education.
- `app/page.tsx` — home (async Server Component; interactive bits are small client children).
- `app/projects` + `app/projects/[slug]` — grid and per-project pages (README rendered).
- `app/api/revalidate` — webhook handler for instant updates.

Deploy on Vercel (Node.js runtime — required for ISR).
