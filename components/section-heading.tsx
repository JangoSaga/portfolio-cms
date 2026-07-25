import { Reveal } from './reveal'

// Shared eyebrow + title pattern used across every section.
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  id,
}: {
  eyebrow: string
  title: string
  subtitle?: string
  id?: string
}) {
  return (
    <Reveal className="space-y-3">
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-emerald-400/60" />
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-400">
          {eyebrow}
        </p>
      </div>
      <h2
        id={id}
        className="max-w-2xl text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">{subtitle}</p>
      ) : null}
    </Reveal>
  )
}
