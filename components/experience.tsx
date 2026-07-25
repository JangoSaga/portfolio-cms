import Image from 'next/image'
import { ArrowUpRight, Briefcase } from 'lucide-react'
import { experience } from '@/lib/profile'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'
import { SkillIcon } from './skill-icon'

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-slate-800/60 py-16 md:py-24">
      <div className="space-y-10">
        <SectionHeading
          eyebrow="Experience"
          title="A timeline of product work."
          subtitle="Roles where I shipped production software with real users."
        />

        <div className="relative">
          {/* vertical spine */}
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-linear-to-b from-emerald-500/50 via-slate-800 to-transparent md:left-[23px]" />

          <div className="space-y-8">
            {experience.map((item, i) => (
              <Reveal key={item.company} delay={i * 0.06} className="relative pl-14 md:pl-16">
                {/* node */}
                <div className="absolute left-0 top-1 grid h-10 w-10 place-items-center overflow-hidden rounded-xl border border-slate-700 bg-slate-900 md:h-12 md:w-12">
                  {item.logo ? (
                    <Image
                      src={item.logo}
                      alt={`${item.company} logo`}
                      width={48}
                      height={48}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Briefcase className="h-5 w-5 text-emerald-300" />
                  )}
                </div>

                <div className="glass rounded-2xl p-5 md:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{item.role}</h3>
                      <p className="text-sm font-medium text-emerald-300">{item.company}</p>
                    </div>
                    <span className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-400">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-slate-500">
                    {item.location} · {item.type}
                  </p>

                  <p className="mt-4 text-sm leading-6 text-slate-300">{item.summary}</p>

                  <ul className="mt-4 space-y-2">
                    {item.highlights.map((h, hi) => (
                      <li key={hi} className="flex gap-3 text-sm leading-6 text-slate-400">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  {item.work && item.work.length > 0 && (
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {item.work.map((w) => (
                        <a
                          key={w.title}
                          href={w.link}
                          target="_blank"
                          rel="noreferrer"
                          className="group overflow-hidden rounded-xl border border-slate-800 bg-slate-950/60 transition-colors hover:border-emerald-500/40"
                        >
                          {w.image && (
                            <div className="relative aspect-[16/9] overflow-hidden">
                              <Image
                                src={w.image}
                                alt={w.title}
                                fill
                                sizes="(max-width: 640px) 100vw, 300px"
                                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                              />
                            </div>
                          )}
                          <div className="flex items-start justify-between gap-2 p-3">
                            <div>
                              <h4 className="text-sm font-semibold text-white">{w.title}</h4>
                              <p className="mt-1 text-xs leading-5 text-slate-400">{w.description}</p>
                            </div>
                            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 transition-colors group-hover:text-emerald-400" />
                          </div>
                        </a>
                      ))}
                    </div>
                  )}

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {item.skills.map((s) => (
                      <span
                        key={s}
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-800 bg-slate-900/60 px-2 py-1 text-xs text-slate-300"
                      >
                        <SkillIcon skill={s} size={16} />
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
