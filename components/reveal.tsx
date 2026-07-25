'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

// Scroll-reveal wrapper so data-driven Server Components stay server-rendered
// while still getting a subtle entrance animation.
export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
  as = 'div',
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  as?: 'div' | 'li' | 'section'
}) {
  const MotionTag = motion[as]
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.21, 0.5, 0.35, 1] }}
    >
      {children}
    </MotionTag>
  )
}
