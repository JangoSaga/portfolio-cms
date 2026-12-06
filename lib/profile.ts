// ---------------------------------------------------------------------------
// Hand-authored profile data (source: Karan_Vishwkarma_CV.pdf).
//
// This is the ONE file to edit for personal content that GitHub cannot know:
// who you are, your links, skills, jobs, and education. Projects are pulled
// automatically from GitHub (see lib/github.ts), so they are NOT listed here.
// ---------------------------------------------------------------------------

export type SkillGroup = {
  label: string
  note: string
  icon: 'code' | 'layout' | 'server' | 'database' | 'chart' | 'wrench' | 'brain'
  items: string[]
}

export type ExperienceSection = {
  title: string
  summary: string
  points: string[]
  metric: { value: string; label: string }
  icon: 'layers' | 'trending' | 'smartphone' | 'gauge'
}

export type ExperienceItem = {
  company: string
  logo?: string
  role: string
  period: string
  location: string
  type: string
  /** Product the role was spent on, shown under the company. */
  product?: string
  summary: string
  /** Work grouped by theme. */
  sections: ExperienceSection[]
  skills: string[]
}

export type EducationItem = {
  institution: string
  degree: string
  field: string
  period: string
  location?: string
  /** e.g. "8.6 CGPA" — leave empty to hide. */
  score?: string
  highlights?: string[]
}

export const profile = {
  name: 'Karan Vishwakarma',
  shortName: 'karan.v',
  // GitHub handle drives the entire autonomous project sync.
  githubUsername: 'JangoSaga',
  roles: [
    'Software Engineer',
    'Full Stack Developer',
    'React Native Developer',
    'Problem Solver',
  ],
  tagline: 'Software engineer shipping production-grade React, Next.js and React Native products.',
  bio: 'Full-stack engineer working across React, Next.js, React Native and Node.js. I ship fintech features end to end, from Fastify and Prisma APIs to SSR/ISR frontends and App Store releases, with a focus on performance and reliability.',
  location: 'Mumbai, India',
  email: 'vishwakarmakaran45@gmail.com',
  phone: '+91 6388001006',
  photo: '/karan photo.jpg',
  resumeUrl:
    'https://drive.google.com/file/d/1Cmxrq-loeSDdbSS_YZUZTFbWU3ACh4GP/view?usp=sharing',
  socials: {
    github: 'https://github.com/JangoSaga',
    linkedin: 'https://www.linkedin.com/in/karan-ajay-vishwakarma/',
    email: 'mailto:vishwakarmakaran45@gmail.com',
  },
}

export const about = {
  paragraphs: [
    'I’m a full-stack software engineer at Pazago, building Precize, a fintech platform for investing in unlisted (pre-IPO) shares. I ship across the stack: a Next.js and TypeScript frontend, a Node.js, Fastify and Prisma backend, and an Expo app live on the App Store and Play Store.',
    'I own high-traffic surfaces end to end. The company shares page drove a 30-40% increase in user interactions, the stock screener filters metrics across 200+ unlisted companies, and an internal admin dashboard cut engineering dependency for content updates.',
    'Performance and reliability are the thread: SSR/ISR with React Query caching took page loads from 3-4s to under 200ms, and a Playwright E2E pipeline on AWS Lambda and GitHub Actions cut production bugs by 60%. Outside work I build distributed systems and ML projects in Python.',
  ],
  principles: [
    'Own features end to end',
    'Performance-first engineering',
    'Measure, then ship',
  ],
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'Languages',
    icon: 'code',
    note: 'core',
    items: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'Java', 'HTML', 'CSS'],
  },
  {
    label: 'Front-End',
    icon: 'layout',
    note: 'web & mobile',
    items: ['React', 'Next.js', 'React Native', 'Zustand', 'React Query', 'Tailwind'],
  },
  {
    label: 'Back-End',
    icon: 'server',
    note: 'server-side',
    items: ['Node.js', 'Fastify', 'Express', 'Prisma', 'FastAPI', 'Flask'],
  },
  {
    label: 'Databases',
    icon: 'database',
    note: 'storage',
    items: ['PostgreSQL', 'MySQL', 'Redis', 'Firebase'],
  },
  {
    label: 'Analytics & Integrations',
    icon: 'chart',
    note: 'growth',
    items: ['PostHog', 'Google Analytics', 'Meta Pixel', 'FCM', 'Crashlytics'],
  },
  {
    label: 'Tools & DevOps',
    icon: 'wrench',
    note: 'delivery',
    items: ['Git', 'GitHub Actions', 'Docker', 'AWS', 'Playwright', 'pytest', 'Linux'],
  },
  {
    label: 'Machine Learning',
    icon: 'brain',
    note: 'personal project',
    items: ['XGBoost', 'scikit-learn', 'pandas'],
  },
]

export const experience: ExperienceItem[] = [
  {
    company: 'Pazago',
    logo: '/precize.jpg',
    role: 'Software Engineer I, Full Stack',
    period: 'Nov 2025 — Present',
    location: 'Mumbai, India',
    type: 'Full-time',
    product: 'Precize: fintech platform for investing in unlisted (pre-IPO) shares',
    summary:
      'Full-stack engineering on Precize across a Next.js/TypeScript frontend, a Node.js, Fastify and Prisma backend, and an Expo mobile app.',
    sections: [
      {
        title: 'Platform & Full-stack',
        summary: 'End-to-end features across a Next.js frontend and a Fastify and Prisma backend.',
        points: [
          'Shipped Events, Sectors and listings end to end, with 20+ REST API endpoints.',
          'Built an internal admin dashboard (Next.js, TypeScript, Tailwind) for stocks, listings, screener buckets, blogs, news and banners, cutting engineering dependency for content updates.',
          'Built a customer support calling module: call tracking, lead lifecycle, cohorts, RM/agent assignment and backup fallback in one auditable workflow.',
        ],
        metric: { value: '20+', label: 'REST endpoints shipped' },
        icon: 'layers',
      },
      {
        title: 'Growth & Product',
        summary: 'User-facing surfaces that moved engagement, signups and revenue.',
        points: [
          'Owned the company shares page: stock graphs, pricing, financials and shareholding patterns.',
          'Built a scalable screener to filter financial metrics across 200+ unlisted companies.',
          'Market Watch: in-app and push alerts for asset events and price alerts, with an events calendar. 5,000-10,000 signups post-launch.',
          'Festival campaigns (Diwali, Navratri): retheming of app and portal with offers. INR 30-40 lakh weekly GMV and 10,000-15,000 signups per campaign.',
          'A/B testing and event tracking with PostHog, GA4, Meta Pixel and FCM across portal and app.',
        ],
        metric: { value: '+30-40%', label: 'user interactions on shares page' },
        icon: 'trending',
      },
      {
        title: 'Mobile',
        summary: 'The Expo app for iOS and Android, from first screen to store release.',
        points: [
          'Built the UI screens in React Native (Expo).',
          'Integrated FCM push notifications and Universal/App Links.',
          'Set up Crashlytics monitoring and handled App Store and Play Store releases.',
        ],
        metric: { value: 'iOS + Android', label: 'shipped to both stores' },
        icon: 'smartphone',
      },
      {
        title: 'Performance & Quality',
        summary: 'Faster pages and fewer regressions reaching production.',
        points: [
          'Cut page load from 3-4s to under 200ms with SSR/ISR and React Query caching, with 30% fewer API calls.',
          'Built a Playwright E2E pipeline on AWS Lambda and GitHub Actions.',
          'Added Husky and ESLint to the workflow.',
        ],
        metric: { value: '-60%', label: 'production bugs' },
        icon: 'gauge',
      },
    ],
    skills: [
      'Next.js',
      'TypeScript',
      'React Native',
      'Node.js',
      'Fastify',
      'Prisma',
      'PostgreSQL',
      'Redis',
      'React Query',
      'Tailwind',
      'PostHog',
      'Playwright',
      'AWS',
    ],
  },
]

export const education: EducationItem[] = [
  {
    institution: 'University of Mumbai',
    degree: 'B.E.',
    field: 'Computer Engineering',
    period: 'Graduating June 2026',
    location: 'Mumbai, Maharashtra',
    score: '9.34 CGPA',
    highlights: ['400+ DSA problems solved across LeetCode, GeeksforGeeks and HackerRank.'],
  },
]
