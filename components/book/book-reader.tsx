"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { pages, bookMeta, TOTAL_PAGES } from "@/lib/book-data"
import { BookCover } from "./book-cover"
import { PageContent } from "./page-content"
import { ProgressIndicator } from "./progress-indicator"
import { MusicPlayer } from "./music-player"
import { CustomCursor } from "./custom-cursor"
import { BackgroundParticles, HeartShower } from "./special-effects"

type Phase = "cover" | "opening" | "reading" | "closing" | "end"

export function BookReader() {
  const [phase, setPhase] = useState<Phase>("cover")
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  const touchStartX = useRef<number | null>(null)

  const open = useCallback(() => {
    setPhase("opening")
    window.setTimeout(() => setPhase("reading"), 1700)
  }, [])

  const goNext = useCallback(() => {
    if (phase !== "reading") return
    if (index + 2 < TOTAL_PAGES) {
      setDirection(1)
      setIndex((i) => i + 2)
    } else {
      // Dernière page -> fermeture du livre
      setPhase("closing")
      window.setTimeout(() => setPhase("end"), 1700)
    }
  }, [index, phase])

  const goPrev = useCallback(() => {
    if (phase !== "reading" || index === 0) return
    setDirection(-1)
    setIndex((i) => i - 2)
  }, [index, phase])

  const reopen = useCallback(() => {
    setIndex(0)
    setDirection(1)
    setPhase("cover")
  }, [])

  // Clavier
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phase !== "reading") return
      if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") {
        e.preventDefault()
        goNext()
      } else if (e.key === "ArrowLeft") {
        e.preventDefault()
        goPrev()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [goNext, goPrev, phase])

  // Tactile (swipe)
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current == null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(dx) > 48) {
      if (dx < 0) goNext()
      else goPrev()
    }
    touchStartX.current = null
  }

  const showBook = phase === "reading"

  return (
    <main
      className="stage-grain relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-4 py-10"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <CustomCursor />
      <BackgroundParticles />
      <HeartShower active={phase === "reading" && index === TOTAL_PAGES - 2} />
      <MusicPlayer src={bookMeta.music} />

      {/* halos de lumière douce animés derrière le livre */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[90vmin] w-[90vmin] rounded-full opacity-65 blur-[120px] animate-pulse-slow"
        style={{
          background:
            "radial-gradient(circle, oklch(0.36 0.12 300 / 0.45) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-10 top-1/4 h-[50vmin] w-[50vmin] rounded-full opacity-40 blur-[100px] animate-float-1"
        style={{
          background:
            "radial-gradient(circle, oklch(0.40 0.14 290 / 0.25) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 bottom-1/4 h-[60vmin] w-[60vmin] rounded-full opacity-35 blur-[110px] animate-float-2"
        style={{
          background:
            "radial-gradient(circle, oklch(0.42 0.12 310 / 0.25) 0%, transparent 70%)",
        }}
      />

      <AnimatePresence mode="wait">
        {/* --- COUVERTURE / OUVERTURE --- */}
        {(phase === "cover" || phase === "opening") && (
          <motion.div
            key="cover"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.5 } }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <BookCover open={phase === "opening"} variant="intro" onOpen={open} />
          </motion.div>
        )}

        {/* --- LECTURE : pages qui se tournent --- */}
        {showBook && (
          <motion.div
            key="reader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            transition={{ duration: 1 }}
            className="book-perspective relative z-10 w-[94vw] max-w-[1360px]"
          >
            {/* reliure / ombre du dos du livre au milieu */}
            <div
              aria-hidden
              className="absolute inset-y-0 left-1/2 z-30 w-[16px] -translate-x-1/2 bg-gradient-to-r from-black/35 via-black/5 to-black/35 opacity-60 pointer-events-none"
            />
            <div
              aria-hidden
              className="absolute inset-y-0 left-1/2 z-30 w-[1px] -translate-x-1/2 bg-white/10 pointer-events-none"
            />
            <div className="relative grid grid-cols-2 gap-0" style={{ aspectRatio: "6 / 4.05" }}>
              {/* feuilles empilées sous la page active (épaisseur du livre) */}
              <div className="paper-texture absolute inset-0 translate-x-[7px] translate-y-[9px] rounded-r-md rounded-l-md opacity-40 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]" />
              <div className="paper-texture absolute inset-0 translate-x-[4px] translate-y-[5px] rounded-r-md rounded-l-md opacity-70" />

              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                {/* PAGE GAUCHE */}
                <motion.article
                  key={`left-${pages[index].id}`}
                  custom={direction}
                  initial={(dir: 1 | -1) => ({
                    rotateY: dir === 1 ? -90 : -20,
                    opacity: dir === 1 ? 0.3 : 0,
                  })}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={(dir: 1 | -1) => ({
                    rotateY: dir === 1 ? -20 : -90,
                    opacity: 0,
                    transition: { duration: 0.8, ease: [0.64, 0, 0.36, 1] },
                  })}
                  transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                  onClick={goPrev}
                  className={`paper-texture preserve-3d relative overflow-hidden rounded-l-md shadow-[0_40px_80px_-35px_rgba(0,0,0,0.8)] ring-1 ring-black/5 select-none ${
                    index > 0 ? "cursor-pointer" : ""
                  }`}
                  style={{ transformOrigin: "right center" }}
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-black/12 to-transparent"
                  />
                  <PageContent page={pages[index]} active pageNumber={index + 1} />
                </motion.article>

                {/* PAGE DROITE */}
                <motion.article
                  key={`right-${pages[index + 1]?.id || "empty"}`}
                  custom={direction}
                  initial={(dir: 1 | -1) => ({
                    rotateY: dir === 1 ? 90 : 20,
                    opacity: dir === 1 ? 0.3 : 0,
                  })}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={(dir: 1 | -1) => ({
                    rotateY: dir === 1 ? 20 : 90,
                    opacity: 0,
                    transition: { duration: 0.8, ease: [0.64, 0, 0.36, 1] },
                  })}
                  transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                  onClick={goNext}
                  className="paper-texture preserve-3d relative overflow-hidden rounded-r-md shadow-[0_40px_80px_-35px_rgba(0,0,0,0.8)] ring-1 ring-black/5 select-none cursor-pointer"
                  style={{ transformOrigin: "left center" }}
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-black/12 to-transparent"
                  />
                  {pages[index + 1] && (
                    <PageContent page={pages[index + 1]} active pageNumber={index + 2} />
                  )}
                </motion.article>
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* --- FERMETURE / FIN --- */}
        {(phase === "closing" || phase === "end") && (
          <motion.div
            key="end"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <BookCover
              open={phase === "closing"}
              variant="end"
              onReopen={phase === "end" ? reopen : undefined}
              endText={{ title: "Fin du chapitre.", subtitle: "Ou début d'un autre ?" }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {showBook && (
        <ProgressIndicator current={Math.min(index + 2, TOTAL_PAGES)} total={TOTAL_PAGES} />
      )}
    </main>
  )
}
