"use client"

import { motion } from "motion/react"
import type { BookPageData } from "@/lib/book-data"
import { cn } from "@/lib/utils"
import { BookPhoto } from "./book-photo"
import { BookVideo } from "./book-video"
import { Reveal, Sequence } from "./reveal"

export function PageContent({
  page,
  active,
  pageNumber,
}: {
  page: BookPageData
  active: boolean
  pageNumber: number
}) {
  const isHero = page.layout === "hero"

  return (
    <div
      className={cn(
        "flex h-full w-full flex-col no-scrollbar",
        isHero ? "overflow-hidden" : "overflow-y-auto px-7 py-9 sm:px-10 sm:py-12 md:px-12"
      )}
    >
      {page.chapter && page.layout !== "hero" && page.layout !== "silence" ? (
        <Reveal active={active} y={8}>
          <ChapterLabel>{page.chapter}</ChapterLabel>
        </Reveal>
      ) : null}

      <div className="flex flex-1 flex-col">
        <LayoutRenderer page={page} active={active} />
      </div>

      {!isHero && (
        <Reveal active={active} delay={0.5} y={6}>
          <div className="mt-6 flex items-center justify-between text-[0.7rem] uppercase tracking-[0.25em] text-ink-faint">
            <span className="font-serif italic tracking-normal text-ink-faint/70">
              {page.id}
            </span>
            <span>{String(pageNumber).padStart(2, "0")}</span>
          </div>
        </Reveal>
      )}
    </div>
  )
}

function ChapterLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-8 flex items-center gap-3">
      <span className="h-px w-8 bg-gold/50" />
      <span className="text-[0.68rem] uppercase tracking-[0.32em] text-gold">{children}</span>
    </div>
  )
}

function Title({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "text-balance font-serif text-4xl font-light leading-[1.05] text-ink sm:text-5xl",
        className,
      )}
    >
      {children}
    </h2>
  )
}

function Body({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="space-y-4">
      {paragraphs.map((p) => (
        <p key={p} className="text-pretty text-[0.95rem] leading-relaxed text-ink-soft">
          {p}
        </p>
      ))}
    </div>
  )
}

function LayoutRenderer({ page, active }: { page: BookPageData; active: boolean }) {
  switch (page.layout) {
    /* ---------- PAGE 01 / 02 : texte + une photographie imprimée ---------- */
    case "photo":
      return (
        <div className="flex flex-1 flex-col justify-center gap-8">
          {page.title ? (
            <Reveal active={active} delay={0.15}>
              <Title>{page.title}</Title>
            </Reveal>
          ) : null}
          {page.photos?.[0] ? (
            <Reveal active={active} delay={0.35}>
              <div className="mx-auto w-[62%] max-w-[220px] -rotate-2">
                <BookPhoto photo={page.photos[0]} priority />
              </div>
            </Reveal>
          ) : null}
          {page.body ? (
            <Reveal active={active} delay={0.55}>
              <Body paragraphs={page.body} />
            </Reveal>
          ) : null}
        </div>
      )

    /* ---------- PAGE 03 / 08 : le silence, pause émotionnelle ---------- */
    case "silence":
      return (
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <Sequence
            active={active}
            lines={page.sequence ?? []}
            gap={2600}
            startDelay={900}
            className="space-y-8"
            lineClassName="font-serif text-3xl font-light leading-snug text-ink first:text-4xl [&:not(:first-child)]:text-2xl [&:not(:first-child)]:text-ink-faint sm:first:text-5xl"
          />
        </div>
      )

    /* ---------- PAGE 04 / 05 : album, photos disposées librement ---------- */
    case "gallery":
      return (
        <div className="flex flex-1 flex-col gap-8">
          {page.title ? (
            <Reveal active={active} delay={0.15}>
              <Title>{page.title}</Title>
            </Reveal>
          ) : null}
          <div className="relative mx-auto flex w-full max-w-[280px] flex-col items-center">
            {page.photos?.map((photo, i) => (
              <Reveal
                key={photo.src + i}
                active={active}
                delay={0.35 + i * 0.22}
                className={cn(
                  "w-full",
                  i === 0 && "z-20 w-[70%] -rotate-2 self-start",
                  i === 1 && "z-10 -mt-6 w-[52%] rotate-3 self-end",
                  i === 2 && "z-0 -mt-4 w-[46%] -rotate-1 self-center",
                )}
              >
                <BookPhoto photo={photo} priority={i === 0} />
              </Reveal>
            ))}
          </div>
          {page.body ? (
            <Reveal active={active} delay={0.7}>
              <Body paragraphs={page.body} />
            </Reveal>
          ) : null}
        </div>
      )

    /* ---------- PAGE 06 : les petits détails, photos + vidéos souvenirs ---------- */
    case "media":
      return (
        <div className="flex flex-1 flex-col justify-center gap-8">
          {page.title ? (
            <Reveal active={active} delay={0.15}>
              <Title className="text-3xl sm:text-4xl">{page.title}</Title>
            </Reveal>
          ) : null}
          <div className="grid grid-cols-2 gap-4">
            {page.photos?.[0] ? (
              <Reveal active={active} delay={0.3} className="col-span-2 mx-auto w-[70%] -rotate-1">
                <BookPhoto photo={page.photos[0]} />
              </Reveal>
            ) : null}
            {page.videos?.map((video, i) => (
              <Reveal key={video.src} active={active} delay={0.45 + i * 0.15}>
                <BookVideo video={video} className={i % 2 === 0 ? "-rotate-2" : "rotate-2"} />
              </Reveal>
            ))}
          </div>
          {page.body ? (
            <Reveal active={active} delay={0.75}>
              <p className="text-balance text-center font-serif text-xl italic leading-relaxed text-ink">
                {page.body[0]}
              </p>
            </Reveal>
          ) : null}
        </div>
      )

    /* ---------- PAGE 07 : et maintenant ?, mystère ---------- */
    case "mystery":
      return (
        <div className="flex flex-1 flex-col justify-center gap-8">
          <Reveal active={active} delay={0.15}>
            <Title>{page.title}</Title>
          </Reveal>
          {page.photos?.[0] ? (
            <Reveal active={active} delay={0.35}>
              <div className="mx-auto w-[64%] max-w-[210px] rotate-1">
                <BookPhoto photo={page.photos[0]} priority />
              </div>
            </Reveal>
          ) : null}
          <Sequence
            active={active}
            lines={page.sequence ?? []}
            gap={2200}
            startDelay={1200}
            className="space-y-4"
            lineClassName="text-pretty font-serif text-lg italic leading-relaxed text-ink-soft last:text-xl last:not-italic last:text-gold"
            emphasizeLast
          />
        </div>
      )

    /* ---------- PAGE 09 : les possibilités interactives ---------- */
    case "possibilities":
      return (
        <div className="flex flex-1 flex-col justify-center gap-10">
          {page.title ? (
            <Reveal active={active} delay={0.15}>
              <Title className="text-3xl sm:text-4xl">{page.title}</Title>
            </Reveal>
          ) : null}
          <div className="flex flex-col gap-7">
            {page.choices?.map((choice, i) => (
              <Reveal key={choice} active={active} delay={0.35 + i * 0.2}>
                <ChoiceLine index={i}>{choice}</ChoiceLine>
              </Reveal>
            ))}
          </div>
        </div>
      )

    /* ---------- PAGE 10 : pour toi, personnel ---------- */
    case "personal":
      return (
        <div className="flex flex-1 flex-col justify-center gap-8">
          {page.title ? (
            <Reveal active={active} delay={0.15}>
              <Title>{page.title}</Title>
            </Reveal>
          ) : null}
          {page.photos?.[0] ? (
            <Reveal active={active} delay={0.35}>
              <div className="mx-auto w-[60%] max-w-[210px] rotate-2">
                <BookPhoto photo={page.photos[0]} priority />
              </div>
            </Reveal>
          ) : null}
          {page.body ? (
            <Reveal active={active} delay={0.55}>
              <Body paragraphs={page.body} />
            </Reveal>
          ) : null}
        </div>
      )

    /* ---------- PAGE 11 : le nouveau chapitre, hero photo ---------- */
    case "hero":
      return (
        <div className="relative h-full w-full overflow-hidden flex items-end">
          {page.photos?.[0] ? (
            <HeroPhoto src={page.photos[0].src} active={active} />
          ) : (
            <div className="absolute inset-0 bg-[oklch(0.3_0.02_70)]" />
          )}
          {page.sequence && page.sequence.length > 0 ? (
            <>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />
              <div className="relative z-10 w-full px-8 pb-12 sm:px-11">
                <Sequence
                  active={active}
                  lines={page.sequence}
                  gap={2400}
                  startDelay={1100}
                  className="space-y-4"
                  lineClassName="text-balance font-serif text-2xl font-light leading-snug text-paper drop-shadow-[0_1px_10px_rgba(0,0,0,0.5)] last:text-gold-soft sm:text-3xl"
                  emphasizeLast
                />
              </div>
            </>
          ) : null}
        </div>
      )

    /* ---------- PAGE 12 : fin / commencement ---------- */
    case "finale":
      return (
        <div className="flex flex-1 flex-col items-center justify-center gap-10 text-center">
          <Sequence
            active={active}
            lines={page.sequence ?? []}
            gap={2600}
            startDelay={1000}
            className="space-y-8"
            lineClassName="font-serif font-light leading-tight text-ink first:text-3xl [&:not(:first-child)]:text-4xl [&:not(:first-child)]:text-gold sm:first:text-4xl sm:[&:not(:first-child)]:text-5xl"
          />
          {page.signature ? (
            <Reveal active={active} delay={5}>
              <p className="font-serif text-xl italic text-ink-soft">{page.signature}</p>
            </Reveal>
          ) : null}
        </div>
      )

    /* ---------- fallback texte simple ---------- */
    default:
      return (
        <div className="flex flex-1 flex-col justify-center gap-6">
          {page.title ? (
            <Reveal active={active} delay={0.15}>
              <Title>{page.title}</Title>
            </Reveal>
          ) : null}
          {page.body ? (
            <Reveal active={active} delay={0.4}>
              <Body paragraphs={page.body} />
            </Reveal>
          ) : null}
        </div>
      )
  }
}

function ChoiceLine({ children, index }: { children: React.ReactNode; index: number }) {
  return (
    <motion.div
      className="group relative cursor-default"
      whileHover="hover"
      initial="rest"
      animate="rest"
    >
      <div className="flex items-baseline gap-4">
        <motion.span
          className="font-serif text-sm italic text-gold/70"
          variants={{ rest: { opacity: 0.4 }, hover: { opacity: 1 } }}
        >
          {String(index + 1).padStart(2, "0")}
        </motion.span>
        <motion.p
          className="text-balance font-serif text-2xl font-light leading-snug text-ink-soft"
          variants={{ rest: { x: 0, color: "oklch(0.42 0.012 62)" }, hover: { x: 6, color: "oklch(0.26 0.012 60)" } }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.p>
      </div>
      <motion.span
        className="mt-2 block h-px bg-gold/60"
        variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }}
        style={{ transformOrigin: "left" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.div>
  )
}

function HeroPhoto({ src, active }: { src: string; active: boolean }) {
  return (
    <motion.div
      className="absolute inset-0"
      initial={{ scale: 1.12 }}
      animate={active ? { scale: 1 } : { scale: 1.12 }}
      transition={{ duration: 6, ease: "easeOut" }}
    >
      <HeroImage src={src} />
    </motion.div>
  )
}

function HeroImage({ src }: { src: string }) {
  return (
    <div className="relative h-full w-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src || "/placeholder.svg"}
        alt="Photographie pleine page"
        crossOrigin="anonymous"
        className="h-full w-full object-cover"
        onError={(e) => {
          const t = e.currentTarget
          t.style.display = "none"
          const parent = t.parentElement
          if (parent) parent.classList.add("bg-[oklch(0.32_0.02_70)]")
        }}
      />
    </div>
  )
}
