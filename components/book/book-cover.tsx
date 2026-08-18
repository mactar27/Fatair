"use client"

import { motion } from "motion/react"
import { bookMeta } from "@/lib/book-data"

/**
 * Livre fermé en 3D. Le plat avant (front cover) est un élément séparé
 * qui pivote autour de la tranche.
 *  - `open`   : le plat est-il ouvert (pour l'ouverture / la fermeture animée)
 *  - `variant`: "intro" (début) ou "end" (fin du chapitre)
 */
export function BookCover({
  open,
  variant,
  onOpen,
  endText,
  onReopen,
}: {
  open: boolean
  variant: "intro" | "end"
  onOpen?: () => void
  onReopen?: () => void
  endText?: { title: string; subtitle: string }
}) {
  const outerRotate = open ? -8 : variant === "end" ? -14 : -22

  // Le livre lui-même s'ouvre / se rouvre au clic.
  const handleBookClick = () => {
    if (open) return
    if (variant === "end") onReopen?.()
    else onOpen?.()
  }
  const clickable = !open

  return (
    <div className="flex flex-col items-center gap-10">
      <div className="book-perspective">
        <motion.div
          className="preserve-3d relative"
          role={clickable ? "button" : undefined}
          tabIndex={clickable ? 0 : undefined}
          aria-label={clickable ? (variant === "end" ? "Relire le livre" : bookMeta.openLabel) : undefined}
          onClick={clickable ? handleBookClick : undefined}
          onKeyDown={
            clickable
              ? (e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    handleBookClick()
                  }
                }
              : undefined
          }
          initial={false}
          animate={{ rotateY: outerRotate, rotateX: open ? 3 : 6 }}
          whileHover={variant === "intro" && !open ? { rotateY: -14, rotateX: 3, y: -6 } : undefined}
          transition={{ type: "spring", stiffness: 90, damping: 18 }}
          style={{
            height: "min(82vh, 680px)",
            aspectRatio: "3 / 4",
            cursor: clickable ? "pointer" : "default",
          }}
        >
          {/* Bloc de pages (tranche visible) */}
          <div className="paper-texture absolute inset-0 translate-x-[6px] rounded-l-[3px] rounded-r-sm shadow-[inset_-8px_0_14px_-10px_rgba(0,0,0,0.4)]">
            <div className="absolute inset-y-2 right-0 w-[10px] rounded-r-sm bg-[repeating-linear-gradient(180deg,oklch(0.9_0.01_82)_0_2px,oklch(0.82_0.012_80)_2px_3px)]" />
          </div>

          {/* Plat avant — pivote pour ouvrir / fermer */}
          <motion.div
            className="preserve-3d absolute inset-0 origin-left"
            initial={false}
            animate={{ rotateY: open ? -168 : 0 }}
            transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
          >
            {/* Face extérieure */}
            <div className="backface-hidden absolute inset-0 overflow-hidden rounded-l-sm rounded-r-[3px] bg-[linear-gradient(150deg,oklch(0.24_0.06_300)_0%,oklch(0.18_0.04_300)_55%,oklch(0.13_0.02_300)_100%)] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] ring-1 ring-black/40">
              <div className="absolute inset-y-0 left-0 w-3 bg-[linear-gradient(90deg,oklch(0.10_0.01_300),oklch(0.18_0.03_300))]" />
              <div className="absolute inset-4 rounded-[2px] border border-gold/30" />
              <div className="flex h-full flex-col items-center justify-center px-8 text-center">
                <span className="mb-6 text-[0.62rem] uppercase tracking-[0.4em] text-gold/70">
                  Un livre pour
                </span>
                <h1 className="text-balance font-serif text-4xl font-light uppercase leading-tight tracking-[0.06em] text-paper sm:text-5xl">
                  {bookMeta.recipient}
                </h1>
                <span className="my-6 h-px w-14 bg-gold/50" />
                <p className="font-serif text-xl italic text-gold-soft">{bookMeta.subtitle}</p>
              </div>
            </div>

            {/* Face intérieure */}
            <div
              className="paper-texture backface-hidden absolute inset-0 rounded-l-[3px] shadow-[inset_6px_0_14px_-10px_rgba(0,0,0,0.35)]"
              style={{ transform: "rotateY(180deg)" }}
            >
              <div className="flex h-full items-center justify-center">
                <span className="font-serif text-sm italic tracking-wide text-ink-faint">
                  ex libris
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {variant === "end" ? (
        <motion.div
          className="flex flex-col items-center text-center"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1.2 }}
        >
          <p className="font-serif text-2xl font-light text-paper">{endText?.title}</p>
          <p className="mt-2 font-serif text-lg italic text-gold-soft">{endText?.subtitle}</p>
          {onReopen ? (
            <button
              type="button"
              onClick={onReopen}
              className="group mt-8 text-[0.66rem] uppercase tracking-[0.35em] text-paper/40 transition-colors hover:text-paper/80"
            >
              Relire le livre
              <span className="mx-auto mt-1 block h-px w-0 bg-gold/50 transition-all duration-500 group-hover:w-full" />
            </button>
          ) : null}
        </motion.div>
      ) : (
        <motion.button
          type="button"
          onClick={onOpen}
          disabled={open}
          className="group relative text-[0.7rem] uppercase tracking-[0.35em] text-paper/70 transition-colors hover:text-paper disabled:opacity-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: open ? 0 : 1 }}
          transition={{ delay: open ? 0 : 0.8, duration: 1 }}
        >
          {bookMeta.openLabel}
          <span className="absolute -bottom-2 left-1/2 h-px w-0 -translate-x-1/2 bg-gold/60 transition-all duration-500 group-hover:w-full" />
        </motion.button>
      )}
    </div>
  )
}
