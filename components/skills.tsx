import { skillGroups } from '@/lib/profile'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'
import { SkillIcon } from './skill-icon'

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
                <div className="mb-5 flex items-baseline justify-between">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-white">
                    {group.label}
                  </h3>
                  <span className="text-[10px] uppercase tracking-[0.15em] text-slate-500">
                    {group.note}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <div
                      key={skill}
                      className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1.5 transition-colors hover:border-emerald-500/40"
                    >
                      <SkillIcon skill={skill} size={20} />
                      <span className="text-xs text-slate-300">{skill}</span>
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
