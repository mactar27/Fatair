"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

export function Navigation({
  onPrev,
  onNext,
  canPrev,
  canNext,
}: {
  onPrev: () => void
  onNext: () => void
  canPrev: boolean
  canNext: boolean
}) {
  return (
    <>
      <NavArrow side="left" onClick={onPrev} disabled={!canPrev} />
      <NavArrow side="right" onClick={onNext} disabled={!canNext} />
    </>
  )
}

function NavArrow({
  side,
  onClick,
  disabled,
}: {
  side: "left" | "right"
  onClick: () => void
  disabled: boolean
}) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={side === "left" ? "Page précédente" : "Page suivante"}
      className={cn(
        "group fixed top-1/2 z-40 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-paper/50 transition-all duration-500",
        "hover:bg-stage-soft/60 hover:text-paper disabled:pointer-events-none disabled:opacity-0",
        side === "left" ? "left-3 sm:left-6" : "right-3 sm:right-6",
      )}
    >
      <Icon
        className={cn(
          "h-6 w-6 transition-transform duration-500",
          side === "left" ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5",
        )}
        strokeWidth={1.3}
      />
    </button>
  )
}
