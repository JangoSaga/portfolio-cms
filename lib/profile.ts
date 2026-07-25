// ---------------------------------------------------------------------------
// Hand-authored profile data.
//
// This is the ONE file to edit for personal content that GitHub cannot know:
// who you are, your links, skills, jobs, and education. Projects are pulled
// automatically from GitHub (see lib/github.ts), so they are NOT listed here.
// ---------------------------------------------------------------------------

export type SkillGroup = {
  label: string
  note: string
  items: string[]
}

export type ExperienceItem = {
  company: string
  logo?: string
  role: string
  period: string
  location: string
  type: string
  summary: string
  highlights: string[]
  skills: string[]
  /** Optional shipped work to showcase under the role. */
  work?: { title: string; description: string; link: string; image?: string }[]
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
    'Frontend Developer',
    'Product Engineer',
    'Problem Solver',
  ],
  tagline: 'Frontend engineer shipping production-grade React & Next.js systems.',
  bio: 'I build polished, reliable web experiences with React, Next.js and thoughtful product engineering. I care about performance, accessibility, and shipping systems that feel calm and dependable.',
  location: 'Mumbai, India',
  email: 'vishwakarmakaran45@gmail.com',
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
    'I’m a software developer who builds pixel-perfect frontend experiences that are reliable, scalable, and production-ready. I focus on Next.js, React, TypeScript, and modern frontend architecture, translating designs into responsive interfaces with precision.',
    'My work emphasizes performance, maintainability, and usability. I’ve improved web performance, Core Web Vitals, SEO rankings, and frontend scalability across production applications, and I optimize rendering, page load, and discoverability through technical SEO.',
    'Recently that’s meant taking SSR/ISR seriously, expanding Playwright end-to-end coverage, and shipping a React Native + Expo app to both stores. I’m also exploring LLM-assisted engineering workflows to keep development efficient and reliable.',
  ],
  principles: [
    'User-first experience',
    'Performance-first engineering',
    'Production-ready quality',
  ],
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'Interface',
    note: 'client-side',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Redux'],
  },
  {
    label: 'Runtime & Delivery',
    note: 'server-side',
    items: ['Node.js', 'Vercel', 'AWS', 'Python', 'Flask', 'Express'],
  },
  {
    label: 'Tooling',
    note: 'workflow',
    items: ['GitHub', 'Git', 'VSCode', 'PyCharm', 'PyTorch'],
  },
]

export const experience: ExperienceItem[] = [
  {
    company: 'Precize',
    logo: '/precize.jpg',
    role: 'Software Engineer I',
    period: 'Nov 2025 — Present',
    location: 'Mumbai, Maharashtra, India',
    type: 'Full-time',
    summary:
      'Building investor-facing fintech products with React, Next.js and TypeScript.',
    highlights: [
      'Built investor-facing features with React, Next.js and TypeScript.',
      'Implemented advanced filtering, stateful screener UX and performance optimizations.',
      'Improved SEO and SSR/ISR strategies to boost discoverability and conversion.',
      'Collaborated with product and backend teams on APIs, testing and integrations.',
    ],
    skills: ['Next.js', 'TypeScript', 'React', 'PostgreSQL', 'Tailwind', 'Redux', 'Node.js'],
    work: [
      {
        title: 'Propaze Finvest',
        description:
          'Institutional private equity marketplace designed for high-trust deal discovery and onboarding.',
        link: 'https://propaze.com',
        image: '/propaze.png',
      },
      {
        title: 'Precize Screener',
        description:
          'Data-heavy screener with advanced filters and live investor workflow support.',
        link: 'https://www.precize.in/screener',
        image: '/precize-screen.png',
      },
    ],
  },
]

// Fill in the period/score once you have them; empty fields simply hide.
export const education: EducationItem[] = [
  {
    institution: 'Thakur College of Engineering and Technology',
    degree: 'B.E.',
    field: 'Computer Engineering',
    period: '2022 - 2026', // e.g. '2021 — 2025'
    location: 'Mumbai, India',
    score: '9.23', // e.g. '8.6 CGPA'
    highlights: [],
  },
]
