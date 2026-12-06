import Image from 'next/image'
import { Briefcase, Gauge, Layers, Smartphone, TrendingUp } from 'lucide-react'
import { experience } from '@/lib/profile'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'
import { SkillIcon } from './skill-icon'

const SECTION_ICONS = {
  layers: Layers,
  trending: TrendingUp,
  smartphone: Smartphone,
  gauge: Gauge,
} as const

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

                  {item.product && <p className="mt-1 text-xs text-slate-500">{item.product}</p>}

                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    {item.sections.map((s, si) => (
                      <section
                        key={s.title}
                        className="flex flex-col rounded-xl border border-slate-800 bg-slate-950/50 p-5"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-3">
                            {(() => {
                              const Icon = SECTION_ICONS[s.icon]
                              return (
                                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-500/15 text-emerald-300">
                                  <Icon className="h-6 w-6" />
                                </span>
                              )
                            })()}
                            <div className="min-w-0">
                              <p className="font-mono text-xs text-emerald-400">
                                {String(si + 1).padStart(2, '0')}
                              </p>
                              <h4 className="text-lg font-semibold text-white">{s.title}</h4>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold leading-none text-emerald-300">
                              {s.metric.value}
                            </p>
                            <p className="mt-1.5 text-xs text-slate-500">{s.metric.label}</p>
                          </div>
                        </div>
                        <p className="mt-4 text-sm leading-6 text-slate-300">{s.summary}</p>
                        <ul className="mt-4 space-y-2.5">
                          {s.points.map((p, pi) => (
                            <li key={pi} className="flex gap-3 text-sm leading-6 text-slate-400">
                              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                              {p}
                            </li>
                          ))}
                        </ul>
                      </section>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {item.skills.map((s) => (
                      <span
                        key={s}
                        title={s}
                        className="grid h-14 w-14 place-items-center rounded-xl border border-slate-700 bg-slate-900/80"
                      >
                        <SkillIcon skill={s} size={34} />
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
