// Maps a human skill label to a skillicons.dev slug and renders the icon.
// Server component (plain <img>), reused by skills, project cards and timeline.

const SLUGS: Record<string, string> = {
  react: 'react',
  'next.js': 'nextjs',
  nextjs: 'nextjs',
  typescript: 'typescript',
  javascript: 'js',
  tailwind: 'tailwind',
  'tailwind css': 'tailwind',
  redux: 'redux',
  zustand: 'zustand',
  'node.js': 'nodejs',
  node: 'nodejs',
  nodejs: 'nodejs',
  express: 'express',
  python: 'python',
  flask: 'flask',
  pytorch: 'pytorch',
  postgresql: 'postgres',
  postgres: 'postgres',
  mongodb: 'mongodb',
  vercel: 'vercel',
  aws: 'aws',
  docker: 'docker',
  github: 'github',
  git: 'git',
  vscode: 'vscode',
  pycharm: 'pycharm',
  figma: 'figma',
  html: 'html',
  css: 'css',
  seo: 'seo',
}

export function skillIconUrl(skill: string): string {
  const slug = SLUGS[skill.toLowerCase()] ?? skill.toLowerCase().replace(/[^a-z0-9]/g, '')
  return `https://skillicons.dev/icons?i=${encodeURIComponent(slug)}`
}

export function SkillIcon({ skill, size = 28 }: { skill: string; size?: number }) {
  return (
    <img
      src={skillIconUrl(skill)}
      alt={skill}
      title={skill}
      width={size}
      height={size}
      loading="lazy"
      className="rounded-md"
      style={{ width: size, height: size }}
    />
  )
}
