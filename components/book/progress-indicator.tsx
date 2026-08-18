"use client"

export function ProgressIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 text-paper/70">
      <span className="font-serif text-lg tabular-nums">{String(current).padStart(2, "0")}</span>
      <span className="relative block h-px w-16 overflow-hidden bg-paper/20">
        <span
          className="absolute inset-y-0 left-0 bg-gold transition-all duration-700 ease-out"
          style={{ width: `${(current / total) * 100}%` }}
        />
      </span>
      <span className="font-serif text-lg tabular-nums text-paper/40">
        {String(total).padStart(2, "0")}
      </span>
    </div>
  )
}
