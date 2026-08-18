"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "motion/react"

interface Heart {
  id: number
  x: number // position horizontale en % (0-100)
  size: number // taille en px
  delay: number // délai de démarrage en s
  duration: number // durée de l'animation en s
}

export function HeartShower({ active }: { active: boolean }) {
  const [hearts, setHearts] = useState<Heart[]>([])

  useEffect(() => {
    if (!active) {
      setHearts([])
      return
    }

    // Générer 35 cœurs avec des propriétés aléatoires
    const newHearts = Array.from({ length: 35 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 20 + 10, // entre 10px et 30px
      delay: Math.random() * 2, // étaler sur 2 secondes
      duration: Math.random() * 3 + 4, // montée en 4-7 secondes
    }))

    setHearts(newHearts)
  }, [active])

  if (!active) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{
              opacity: 0,
              y: "110vh",
              x: `${heart.x}vw`,
              scale: 0.5,
              rotate: 0,
            }}
            animate={{
              opacity: [0, 0.8, 0.8, 0],
              y: "-10vh",
              x: `${heart.x + (Math.random() * 20 - 10)}vw`, // dérive légèrement
              scale: [0.5, 1.2, 1, 0.8],
              rotate: Math.random() * 360 - 180,
            }}
            transition={{
              duration: heart.duration,
              delay: heart.delay,
              ease: "easeOut",
              repeat: Infinity,
            }}
            className="absolute"
            style={{ width: heart.size, height: heart.size }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-full w-full text-gold-soft/80"
              style={{
                filter: "drop-shadow(0 2px 5px rgba(234, 179, 8, 0.3))",
                color: Math.random() > 0.5 ? "oklch(0.65 0.18 300)" : "oklch(0.72 0.12 300)", // nuances de violet / rose
              }}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

interface Particle {
  id: number
  x: number
  y: number
  size: number
  duration: number
}

export function BackgroundParticles() {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2, // 2-6px
      duration: Math.random() * 10 + 15, // 15-25s
    }))
    setParticles(newParticles)
  }, [])

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{
            opacity: Math.random() * 0.3 + 0.1,
            x: `${p.x}vw`,
            y: `${p.y}vh`,
          }}
          animate={{
            x: [
              `${p.x}vw`,
              `${p.x + (Math.random() * 10 - 5)}vw`,
              `${p.x - (Math.random() * 10 - 5)}vw`,
              `${p.x}vw`,
            ],
            y: [
              `${p.y}vh`,
              `${p.y - (Math.random() * 12 - 6)}vh`,
              `${p.y + (Math.random() * 12 - 6)}vh`,
              `${p.y}vh`,
            ],
            opacity: [0.1, 0.5, 0.2, 0.1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute rounded-full bg-gold-soft/30 blur-[1px]"
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: "oklch(0.72 0.10 300 / 0.25)", // violet soft
          }}
        />
      ))}
    </div>
  )
}
