"use client"

import { useEffect, useState, type ReactNode } from "react"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

/** Fades + lifts content in when the page becomes active. */
export function Reveal({
  active,
  delay = 0,
  y = 14,
  children,
  className,
}: {
  active: boolean
  delay?: number
  y?: number
  children: ReactNode
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Reveals lines one at a time with a pause between each,
 * only after the page is active. Used for the "emotional pause" pages.
 */
export function Sequence({
  active,
  lines,
  className,
  lineClassName,
  gap = 1800,
  startDelay = 700,
  emphasizeLast = false,
}: {
  active: boolean
  lines: string[]
  className?: string
  lineClassName?: string
  gap?: number
  startDelay?: number
  emphasizeLast?: boolean
}) {
  const [visible, setVisible] = useState(0)

  useEffect(() => {
    if (!active) {
      setVisible(0)
      return
    }
    const timers: ReturnType<typeof setTimeout>[] = []
    lines.forEach((_, i) => {
      timers.push(setTimeout(() => setVisible((v) => Math.max(v, i + 1)), startDelay + i * gap))
    })
    return () => timers.forEach(clearTimeout)
  }, [active, lines, gap, startDelay])

  return (
    <div className={className}>
      {lines.map((line, i) => {
        const isLast = i === lines.length - 1
        return (
          <motion.p
            key={line}
            initial={{ opacity: 0, y: 10 }}
            animate={visible > i ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              lineClassName,
              emphasizeLast && isLast && "text-gold",
            )}
          >
            {line}
          </motion.p>
        )
      })}
    </div>
  )
}
