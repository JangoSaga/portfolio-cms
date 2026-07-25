import { Check } from 'lucide-react'
import { about } from '@/lib/profile'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-slate-800/60 py-16 md:py-24">
      <div className="space-y-10">
        <SectionHeading
          eyebrow="About"
          title="Frontend engineer building products people rely on."
        />
        <div className="grid gap-8 md:grid-cols-[1.6fr_1fr]">
          <Reveal className="space-y-5 text-base leading-7 text-slate-400" delay={0.05}>
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.12}>
            <div className="glass rounded-2xl p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400">
                Principles
              </p>
              <ul className="mt-4 space-y-3">
                {about.principles.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">
                      <Check className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
