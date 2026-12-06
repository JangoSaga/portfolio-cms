import Header from '@/components/header'
import Hero from '@/components/hero'
import About from '@/components/about'
import Skills from '@/components/skills'
import Experience from '@/components/experience'
import Education from '@/components/education'
import Projects from '@/components/projects'
import Contact from '@/components/contact'
import Footer from '@/components/footer'
import { getProjects } from '@/lib/github'

// Regenerate hourly: new portfolio-tagged repos
// appear on their own without a redeploy (ISR).
export const revalidate = 3600

export default async function Home() {
  const projects = await getProjects()

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Projects projects={projects} />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
