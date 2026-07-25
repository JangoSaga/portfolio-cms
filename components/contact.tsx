'use client'

import { useActionState, useEffect, useRef, useState } from 'react'
import { CheckCircle2, Github, Linkedin, Mail, Send, AlertCircle } from 'lucide-react'
import { sendContact, type ContactState } from '@/app/actions/contact'
import { profile } from '@/lib/profile'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'

const initialState: ContactState = { status: 'idle' }

const CARDS = [
  { icon: Mail, label: 'Email', value: profile.email, href: profile.socials.email },
  { icon: Github, label: 'GitHub', value: '@JangoSaga', href: profile.socials.github },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'karan-ajay-vishwakarma',
    href: profile.socials.linkedin,
  },
]

const field =
  'w-full rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20'

export default function Contact() {
  const [state, formAction, pending] = useActionState(sendContact, initialState)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const formRef = useRef<HTMLFormElement>(null)

  // Zero-config path: if no email provider is set the server returns 'fallback'
  // and we open the visitor's mail client with the message prefilled.
  useEffect(() => {
    if (state.status === 'fallback') {
      const subject = encodeURIComponent(`Portfolio message from ${form.name || 'a visitor'}`)
      const body = encodeURIComponent(
        `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ''}`,
      )
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    }
    if (state.status === 'sent') {
      setForm({ name: '', email: '', message: '' })
      formRef.current?.reset()
    }
  }, [state.status]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section id="contact" className="scroll-mt-24 border-t border-slate-800/60 py-16 md:py-24">
      <div className="space-y-10">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something great together."
          subtitle="Have an idea, a role, or just a question? Send a note and I'll get back to you."
        />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {CARDS.map((c) => {
              const Icon = c.icon
              const external = c.href.startsWith('http')
              return (
                <a
                  key={c.label}
                  href={c.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  className="glass group flex items-center gap-3 rounded-xl p-4 transition-colors hover:border-emerald-500/40"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-slate-800/60 text-slate-300 transition-colors group-hover:text-emerald-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">{c.label}</p>
                    <p className="truncate text-sm text-slate-200">{c.value}</p>
                  </div>
                </a>
              )
            })}
          </Reveal>

          <Reveal delay={0.1}>
            <form ref={formRef} action={formAction} className="glass grid gap-4 rounded-2xl p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2">
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-slate-500">
                    Name
                  </span>
                  <input
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className={field}
                  />
                  {state.fieldErrors?.name && (
                    <span className="text-xs text-red-400">{state.fieldErrors.name}</span>
                  )}
                </label>
                <label className="space-y-2">
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-slate-500">
                    Email
                  </span>
                  <input
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@example.com"
                    className={field}
                  />
                  {state.fieldErrors?.email && (
                    <span className="text-xs text-red-400">{state.fieldErrors.email}</span>
                  )}
                </label>
              </div>

              <label className="space-y-2">
                <span className="block text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  Message
                </span>
                <textarea
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about your project or question"
                  className={field}
                />
                {state.fieldErrors?.message && (
                  <span className="text-xs text-red-400">{state.fieldErrors.message}</span>
                )}
              </label>

              {state.status === 'sent' && (
                <p className="flex items-center gap-2 text-sm text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  {state.message}
                </p>
              )}
              {state.status === 'error' && state.message && (
                <p className="flex items-center gap-2 text-sm text-red-400">
                  <AlertCircle className="h-4 w-4" />
                  {state.message}
                </p>
              )}
              {state.status === 'fallback' && (
                <p className="text-sm text-slate-400">Opening your email app…</p>
              )}

              <button
                type="submit"
                disabled={pending}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-emerald-950 transition-colors hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {pending ? 'Sending…' : 'Send message'}
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
