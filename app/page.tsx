import Header from '@/components/header'
import Hero from '@/components/hero'
import About from '@/components/about'
import Skills from '@/components/skills'
import Experience from '@/components/experience'
import Education from '@/components/education'
import Projects from '@/components/projects'
import GitHubStats from '@/components/github-stats'
import Contact from '@/components/contact'
import Footer from '@/components/footer'
import { getProjects, getGitHubStats } from '@/lib/github'

// Regenerate hourly: new portfolio-tagged repos and fresh GitHub stats
// appear on their own without a redeploy (ISR).
export const revalidate = 3600

export default async function Home() {
  const [projects, stats] = await Promise.all([getProjects(), getGitHubStats()])

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <Hero
          stats={{
            publicRepos: stats.publicRepos,
            followers: stats.followers,
            totalStars: stats.totalStars,
            contributions: stats.contributions?.total,
          }}
        />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Projects projects={projects} />
        <GitHubStats stats={stats} />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
