import { BarChart3, Brain, Code2, Database, LayoutTemplate, Server, Wrench } from 'lucide-react'
import { skillGroups } from '@/lib/profile'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'
import { SkillIcon } from './skill-icon'

const GROUP_ICONS = {
  code: Code2,
  layout: LayoutTemplate,
  server: Server,
  database: Database,
  chart: BarChart3,
  wrench: Wrench,
  brain: Brain,
} as const

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-t border-slate-800/60 py-16 md:py-24">
      <div className="space-y-10">
        <SectionHeading
          eyebrow="Skills"
          title="The toolkit behind the work."
          subtitle="Technologies I reach for across the stack, from interface to delivery."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.label} delay={gi * 0.08}>
              <div className="glass h-full rounded-2xl p-6">
                <div className="mb-5 flex items-center gap-3">
                  {(() => {
                    const Icon = GROUP_ICONS[group.icon]
                    return (
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-500/15 text-emerald-300">
                        <Icon className="h-6 w-6" />
                      </span>
                    )
                  })()}
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-white">{group.label}</h3>
                    <span className="text-[10px] uppercase tracking-[0.15em] text-slate-500">
                      {group.note}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  {group.items.map((skill) => (
                    <div
                      key={skill}
                      title={skill}
                      className="grid h-16 w-16 place-items-center rounded-xl border border-slate-700 bg-slate-900/80 transition-all hover:-translate-y-0.5 hover:border-emerald-500/50"
                    >
                      <SkillIcon skill={skill} size={40} />
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
