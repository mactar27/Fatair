"use client"

import { useState } from "react"
import type { PhotoItem } from "@/lib/book-data"
import { cn } from "@/lib/utils"

const ratioClass: Record<NonNullable<PhotoItem["ratio"]>, string> = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
}

export function BookPhoto({
  photo,
  className,
  priority,
}: {
  photo: PhotoItem
  className?: string
  priority?: boolean
}) {
  const [failed, setFailed] = useState(false)
  const ratio = photo.ratio ?? "portrait"

  return (
    <figure
      className={cn(
        // Printed-photograph feel: soft mat, hairline edge, layered shadow
        "group/photo relative bg-paper p-[6px] pb-8",
        "shadow-[0_1px_1px_rgba(0,0,0,0.04),0_18px_40px_-22px_rgba(30,20,10,0.55)]",
        "ring-1 ring-black/[0.04]",
        className,
      )}
    >
      <div className={cn("relative w-full overflow-hidden bg-paper-edge", ratioClass[ratio])}>
        {!failed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo.src || "/placeholder.svg"}
            alt={photo.caption ?? "Photographie"}
            onError={() => setFailed(true)}
            loading={priority ? "eager" : "lazy"}
            className="h-full w-full object-cover"
            crossOrigin="anonymous"
          />
        ) : (
          <PhotoPlaceholder />
        )}
        {/* subtle sheen like a real print under light */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/0 to-white/10 opacity-0 transition-opacity duration-700 group-hover/photo:opacity-100" />
      </div>
      {photo.caption ? (
        <figcaption className="absolute inset-x-0 bottom-2 text-center font-serif text-sm italic text-ink-faint">
          {photo.caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

function PhotoPlaceholder() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[oklch(0.93_0.01_82)] text-ink-faint">
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="opacity-50"
      >
        <rect x="3" y="4" width="18" height="16" rx="1" />
        <circle cx="9" cy="10" r="2" />
        <path d="m21 17-5-5L5 20" />
      </svg>
      <span className="font-serif text-sm italic tracking-wide">photographie à venir</span>
    </div>
  )
}
