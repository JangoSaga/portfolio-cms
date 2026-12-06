// Renders a skill as a logo only (no label). Server component, plain <img>.
//
// Source: Simple Icons CDN, which lets us pick the colour. Dark brand logos
// are forced to white so they stay visible on the dark theme. Skills with no
// public logo fall back to a monogram tile.

type Icon = { slug: string; color?: string; src?: string }

const WHITE = 'ffffff'

const ICONS: Record<string, Icon> = {
  react: { slug: 'react' },
  'react native': { slug: 'react' },
  'react query': { slug: 'reactquery' },
  'next.js': { slug: 'nextdotjs', color: WHITE },
  nextjs: { slug: 'nextdotjs', color: WHITE },
  typescript: { slug: 'typescript' },
  javascript: { slug: 'javascript' },
  tailwind: { slug: 'tailwindcss' },
  'tailwind css': { slug: 'tailwindcss' },
  redux: { slug: 'redux' },
  'node.js': { slug: 'nodedotjs' },
  node: { slug: 'nodedotjs' },
  nodejs: { slug: 'nodedotjs' },
  fastify: { slug: 'fastify', color: WHITE },
  express: { slug: 'express', color: WHITE },
  prisma: { slug: 'prisma', color: WHITE },
  fastapi: { slug: 'fastapi' },
  flask: { slug: 'flask', color: WHITE },
  python: { slug: 'python' },
  java: { slug: 'openjdk' },
  html: { slug: 'html5' },
  css: { slug: 'css3', src: 'https://cdn.jsdelivr.net/npm/simple-icons@11.14.0/icons/css3.svg' },
  postgresql: { slug: 'postgresql' },
  postgres: { slug: 'postgresql' },
  mysql: { slug: 'mysql' },
  redis: { slug: 'redis' },
  firebase: { slug: 'firebase' },
  mongodb: { slug: 'mongodb' },
  posthog: { slug: 'posthog', color: WHITE },
  'google analytics': { slug: 'googleanalytics' },
  'meta pixel': { slug: 'meta' },
  fcm: { slug: 'firebase' },
  crashlytics: { slug: 'firebase' },
  expo: { slug: 'expo', color: WHITE },
  git: { slug: 'git' },
  github: { slug: 'github', color: WHITE },
  'github actions': { slug: 'githubactions' },
  docker: { slug: 'docker' },
  aws: { slug: 'amazonaws', color: 'FF9900', src: 'https://cdn.simpleicons.org/amazonaws/FF9900' },
  vercel: { slug: 'vercel', color: WHITE },
  playwright: {
    slug: 'playwright',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/playwright/playwright-original.svg',
  },
  pytest: { slug: 'pytest' },
  linux: { slug: 'linux' },
  scikitlearn: { slug: 'scikitlearn' },
  'scikit-learn': { slug: 'scikitlearn' },
  pandas: { slug: 'pandas', color: WHITE },
  vscode: { slug: 'visualstudiocode' },
  pycharm: { slug: 'pycharm' },
  pytorch: { slug: 'pytorch' },
  figma: { slug: 'figma' },
}

// No public logo available for these; shown as a monogram.
const MONOGRAM: Record<string, string> = {
  zustand: 'Zu',
  xgboost: 'XGB',
  sql: 'SQL',
  seo: 'SEO',
}

export function skillIconUrl(skill: string): string | null {
  const icon = ICONS[skill.toLowerCase()]
  if (!icon) return null
  if (icon.src) return icon.src
  return `https://cdn.simpleicons.org/${icon.slug}${icon.color ? `/${icon.color}` : ''}`
}

export function SkillIcon({ skill, size = 28 }: { skill: string; size?: number }) {
  const url = skillIconUrl(skill)

  if (!url) {
    const text = MONOGRAM[skill.toLowerCase()] ?? skill.slice(0, 2)
    return (
      <span
        role="img"
        aria-label={skill}
        title={skill}
        className="grid place-items-center rounded-md bg-slate-700/60 font-bold text-slate-100"
        style={{ width: size, height: size, fontSize: Math.max(10, size * 0.34) }}
      >
        {text}
      </span>
    )
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt={skill}
      title={skill}
      width={size}
      height={size}
      loading="lazy"
      style={{ width: size, height: size }}
    />
  )
}
