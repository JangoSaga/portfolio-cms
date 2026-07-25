import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { Inter } from 'next/font/google'
import './globals.css'
import { profile } from '@/lib/profile'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://karan-portfolio.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — Frontend Engineer`,
    template: `%s · ${profile.name}`,
  },
  description: profile.tagline,
  keywords: ['Karan Vishwakarma', 'Frontend Engineer', 'React', 'Next.js', 'TypeScript', 'Portfolio'],
  authors: [{ name: profile.name, url: profile.socials.github }],
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: `${profile.name} — Frontend Engineer`,
    description: profile.tagline,
    siteName: profile.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.name} — Frontend Engineer`,
    description: profile.tagline,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-ambient min-h-screen text-slate-300 antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
