"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react"
import { cn } from "@/lib/utils"

export function MusicPlayer({ src }: { src: string }) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [open, setOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(0.35)
  const [unavailable, setUnavailable] = useState(false)

  useEffect(() => {
    const a = audioRef.current
    if (a) a.volume = volume
  }, [volume])

  useEffect(() => {
    const a = audioRef.current
    if (a) a.muted = muted
  }, [muted])

  const togglePlay = async () => {
    const a = audioRef.current
    if (!a) return
    try {
      if (playing) {
        a.pause()
        setPlaying(false)
      } else {
        await a.play()
        setPlaying(true)
      }
    } catch {
      setUnavailable(true)
      setPlaying(false)
    }
  }

  return (
    <div className="fixed right-4 top-4 z-50 flex items-center gap-2 sm:right-6 sm:top-6">
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, x: 12, width: 0 }}
            animate={{ opacity: 1, x: 0, width: "auto" }}
            exit={{ opacity: 0, x: 12, width: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 overflow-hidden rounded-full bg-stage-soft/80 px-4 py-2 backdrop-blur-md ring-1 ring-paper/10"
          >
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Mettre en pause" : "Lire la musique"}
              className="text-paper/80 transition-colors hover:text-paper"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? "Réactiver le son" : "Couper le son"}
              className="text-paper/80 transition-colors hover:text-paper"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Volume"
              className="h-1 w-20 cursor-pointer appearance-none rounded-full bg-paper/20 accent-gold"
            />
            {unavailable ? (
              <span className="whitespace-nowrap font-serif text-xs italic text-paper/50">
                musique à venir
              </span>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Musique"
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-full bg-stage-soft/80 text-paper/80 backdrop-blur-md ring-1 ring-paper/10 transition-colors hover:text-paper",
          playing && "text-gold",
        )}
      >
        <Music className="h-4 w-4" />
      </button>

      {/* Ne démarre jamais automatiquement */}
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <audio ref={audioRef} src={src} loop preload="none" onError={() => setUnavailable(true)} />
    </div>
  )
}
