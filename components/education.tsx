import { GraduationCap, MapPin } from 'lucide-react'
import { education } from '@/lib/profile'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'

export default function Education() {
  if (!education.length) return null

  return (
    <section id="education" className="scroll-mt-24 border-t border-slate-800/60 py-16 md:py-24">
      <div className="space-y-10">
        <SectionHeading eyebrow="Education" title="Where it started." />

        <div className="grid gap-4 md:grid-cols-2">
          {education.map((ed, i) => (
            <Reveal key={ed.institution} delay={i * 0.08}>
              <div className="glass h-full rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-500/15 text-emerald-300">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-semibold text-white">
                      {ed.degree} · {ed.field}
                    </h3>
                    <p className="mt-0.5 text-sm text-slate-300">{ed.institution}</p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                      {ed.period ? <span>{ed.period}</span> : null}
                      {ed.location ? (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {ed.location}
                        </span>
                      ) : null}
                      {ed.score ? (
                        <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                          {ed.score}
                        </span>
                      ) : null}
                    </div>

                    {ed.highlights && ed.highlights.length > 0 && (
                      <ul className="mt-4 space-y-1.5">
                        {ed.highlights.map((h, hi) => (
                          <li key={hi} className="flex gap-2 text-sm text-slate-400">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
