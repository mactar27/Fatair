"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Play, X } from "lucide-react"
import type { VideoItem } from "@/lib/book-data"
import { cn } from "@/lib/utils"

export function BookVideo({ video, className }: { video: VideoItem; className?: string }) {
  const [open, setOpen] = useState(false)
  const [failed, setFailed] = useState(false)
  const thumbRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    // Nudge the thumbnail to a frame so it doesn't look empty.
    const v = thumbRef.current
    if (v) {
      const onLoaded = () => {
        try {
          v.currentTime = 0.1
        } catch {
          /* ignore */
        }
      }
      v.addEventListener("loadeddata", onLoaded)
      return () => v.removeEventListener("loadeddata", onLoaded)
    }
  }, [])

  return (
    <>
      <button
        type="button"
        onClick={() => !failed && setOpen(true)}
        className={cn(
          "group/vid relative block overflow-hidden rounded-md bg-paper p-[6px]",
          "shadow-[0_1px_1px_rgba(0,0,0,0.04),0_16px_36px_-22px_rgba(30,20,10,0.55)] ring-1 ring-black/[0.04]",
          className,
        )}
        aria-label={video.caption ? `Lire la vidéo : ${video.caption}` : "Lire la vidéo"}
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[3px] bg-paper-edge">
          {!failed ? (
            <video
              ref={thumbRef}
              src={video.src}
              poster={video.poster}
              muted
              playsInline
              preload="metadata"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[oklch(0.93_0.01_82)] text-ink-faint">
              <span className="font-serif text-sm italic">vidéo à venir</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper/85 text-ink shadow-md backdrop-blur-sm transition-transform duration-500 group-hover/vid:scale-110">
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          </span>
        </div>
        {video.caption ? (
          <span className="block pb-1 pt-2 text-center font-serif text-sm italic text-ink-faint">
            {video.caption}
          </span>
        ) : null}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-stage/95 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <button
              type="button"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full text-paper/80 transition-colors hover:text-paper"
              aria-label="Fermer"
              onClick={() => setOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
            <motion.div
              className="w-full max-w-3xl overflow-hidden rounded-lg bg-black shadow-2xl"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
              <video src={video.src} controls autoPlay playsInline className="h-full w-full" />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
