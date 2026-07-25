'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Github, Mail, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import { profile } from '@/lib/profile'

function TypingCycle({ words }: { words: string[] }) {
  const [wordIndex, setWordIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [blink, setBlink] = useState(true)

  useEffect(() => {
    const typingSpeed = isDeleting ? 55 : 120
    if (!isDeleting && subIndex === words[wordIndex].length) {
      const t = setTimeout(() => setIsDeleting(true), 1400)
      return () => clearTimeout(t)
    }
    if (isDeleting && subIndex === 0) {
      const t = setTimeout(() => {
        setIsDeleting(false)
        setWordIndex((p) => (p + 1) % words.length)
      }, 400)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setSubIndex((p) => p + (isDeleting ? -1 : 1)), typingSpeed)
    return () => clearTimeout(t)
  }, [subIndex, isDeleting, wordIndex, words])

  useEffect(() => {
    const i = setInterval(() => setBlink((b) => !b), 500)
    return () => clearInterval(i)
  }, [])

  return (
    <span aria-live="polite" className="text-emerald-300">
      {words[wordIndex].substring(0, subIndex)}
      <span
        className={`ml-1 inline-block h-4 w-[2px] translate-y-0.5 bg-emerald-400 transition-opacity ${
          blink ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </span>
  )
}

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

export type HeroStats = {
  publicRepos: number
  followers: number
  totalStars: number
  contributions?: number
}

export default function Hero({ stats }: { stats: HeroStats }) {
  const chips = [
    { label: 'Repos', value: stats.publicRepos || '—' },
    { label: 'Followers', value: stats.followers || '—' },
    { label: 'Stars', value: stats.totalStars || '—' },
    {
      label: 'Contributions',
      value: stats.contributions ? `${stats.contributions}` : '—',
    },
  ]

  return (
    <section id="top" className="relative pt-14 pb-16 md:pt-20 md:pb-24">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <motion.div
        className="grid items-center gap-12 md:grid-cols-[1.15fr_0.85fr]"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      >
        <div className="space-y-6">
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/50 px-3 py-1 text-xs"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-slate-400">Available for opportunities</span>
          </motion.div>

          <motion.p variants={fadeUp} className="text-sm font-medium uppercase tracking-[0.25em]">
            <TypingCycle words={profile.roles} />
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl"
          >
            <span className="text-slate-200">Hi, I&apos;m </span>
            <span className="text-gradient">Karan Vishwakarma</span>.
          </motion.h1>

          <motion.p variants={fadeUp} className="max-w-xl text-base leading-7 text-slate-400 sm:text-lg">
            {profile.bio}
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-emerald-950 transition-colors hover:bg-emerald-400"
            >
              View projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
            >
              <Mail className="h-4 w-4" />
              Get in touch
            </Link>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="flex items-center gap-2 text-sm text-slate-400">
            <MapPin className="h-4 w-4 text-emerald-400" />
            <span>{profile.location}</span>
          </motion.div>

          <motion.dl variants={fadeUp} className="grid max-w-lg grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
            {chips.map((c) => (
              <div
                key={c.label}
                className="min-w-0 rounded-xl border border-slate-800 bg-slate-900/40 px-2 py-3 text-center"
              >
                <dt className="truncate text-[10px] uppercase tracking-wider text-slate-500 sm:tracking-widest">
                  {c.label}
                </dt>
                <dd className="mt-1 text-lg font-semibold text-white">{c.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          variants={fadeUp}
          className="relative mx-auto w-full max-w-xs md:max-w-sm"
        >
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-tr from-emerald-500/20 via-transparent to-sky-500/10 blur-2xl" />
          <div className="glass relative overflow-hidden rounded-[1.75rem] p-3">
            <span className="absolute -left-px -top-px z-10 h-4 w-4 rounded-tl-[1.75rem] border-l-2 border-t-2 border-emerald-400/60" />
            <span className="absolute -right-px -bottom-px z-10 h-4 w-4 rounded-br-[1.75rem] border-b-2 border-r-2 border-emerald-400/60" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem]">
              <Image
                src={profile.photo}
                alt={profile.name}
                fill
                priority
                sizes="(max-width: 768px) 80vw, 380px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07090d]/70 via-transparent to-transparent" />
            </div>
          </div>
          <div className="glass absolute -bottom-5 -left-5 hidden rounded-2xl px-4 py-3 sm:block">
            <p className="text-[10px] uppercase tracking-widest text-slate-500">Currently</p>
            <p className="text-sm font-medium text-white">SDE @ Precize</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
