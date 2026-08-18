/**
 * Toutes les données du livre sont centralisées ici.
 * Version : Galerie de compliments pour Ndeye Fatou Fall.
 */

export type PhotoItem = {
  src: string
  caption?: string
  ratio?: "portrait" | "landscape" | "square"
}

export type VideoItem = {
  src: string
  poster?: string
  caption?: string
}

export type BookPageData = {
  id: string
  chapter?: string
  title?: string
  body?: string[]
  sequence?: string[]
  photos?: PhotoItem[]
  videos?: VideoItem[]
  choices?: string[]
  signature?: string
  layout:
    | "text"
    | "silence"
    | "photo"
    | "gallery"
    | "media"
    | "mystery"
    | "possibilities"
    | "personal"
    | "hero"
    | "finale"
}

export const bookMeta = {
  recipient: "Ndeye Fatou",
  subtitle: "Quelques mots pour toi",
  author: "Amadou",
  openLabel: "Ouvrir l'album",
  music: "/music/theme.mp3",
}

export const pages: BookPageData[] = [
  // DOUBLE-PAGE 1 (Pages 1 & 2)
  // Gauche : Écriture
  {
    id: "elegance-text",
    chapter: "Instant I",
    title: "Une grâce infinie",
    layout: "text",
    body: [
      "Il y a une douceur magique dans ton regard, et cette façon si délicate dont ta main effleure ta joue...",
      "Enveloppée de noir, tu captes la lumière naturelle d'une manière incroyable.",
      "Cette première image révèle toute la classe et le charme irrésistible qui émanent de toi.",
    ],
  },
  // Droite : Photo
  {
    id: "elegance-photo",
    layout: "hero",
    photos: [{ src: "/images/ndeye-01.jpg", caption: "Simplement toi", ratio: "portrait" }],
  },

  // DOUBLE-PAGE 2 (Pages 3 & 4)
  // Gauche : Écriture
  {
    id: "sourire-text",
    chapter: "Instant II",
    title: "Éclat et sérénité",
    layout: "text",
    body: [
      "L'harmonie est parfaite entre la légèreté de ce voile bleu ciel et la douceur de ce haut rose.",
      "Ce petit cœur doré qui repose à ton cou ajoute une touche délicate à ton allure si pure.",
      "Tout chez toi dégage une sérénité et une beauté authentique qui apaisent le cœur.",
    ],
  },
  // Droite : Photo
  {
    id: "sourire-photo",
    layout: "hero",
    photos: [{ src: "/images/ndeye-02.jpg", ratio: "portrait" }],
  },

  // DOUBLE-PAGE 3 (Pages 5 & 6)
  // Gauche : Écriture
  {
    id: "charme-text",
    chapter: "Instant III",
    title: "Poésie instantanée",
    layout: "text",
    body: [
      "Même capturée à travers l'écran d'un simple appareil, ta beauté crève l'écran.",
      "Ce contraste intemporel entre le noir et le blanc, et cette pose pensive...",
      "Tu as cette faculté rare de rendre chaque instant artistique et profondément charmant.",
    ],
  },
  // Droite : Photo
  {
    id: "charme-photo",
    layout: "hero",
    photos: [{ src: "/images/ndeye-03.jpg", ratio: "portrait" }],
  },

  // DOUBLE-PAGE 4 (Pages 7 & 8)
  // Gauche : Écriture
  {
    id: "lumiere-text",
    chapter: "Instant IV",
    title: "Sous tous les angles",
    layout: "text",
    body: [
      "Quatre clichés complices, quatre expressions fascinantes d'un même visage.",
      "Ce voile rose vibrant s'associe magnifiquement aux tons bleus de ton haut.",
      "Ta main caressant ton menton, ton regard intense... Tu rayonnes de beauté sous chaque facette.",
    ],
  },
  // Droite : Photo
  {
    id: "lumiere-photo",
    layout: "hero",
    photos: [{ src: "/images/ndeye-04.jpg", ratio: "portrait" }],
  },

  // DOUBLE-PAGE 5 (Pages 9 & 10)
  // Gauche : Écriture
  {
    id: "dedicace-text",
    chapter: "Fin",
    layout: "finale",
    sequence: [
      "Ces clichés où tu rayonnes à chaque instant,",
      "Je t'ai dit aujourd'hui même que tu étais mon crush...",
      "Mais à vrai dire, ce sentiment n'a peut-être jamais disparu. 😉",
      "Pour Ndeye Fatou, tout simplement sublime.",
    ],
    signature: "— Amadou",
  },
  // Droite : Photo finale (ndeye-05)
  {
    id: "dedicace-fin",
    layout: "hero",
    photos: [{ src: "/images/ndeye-05.jpg", ratio: "portrait" }],
  },
]

export const TOTAL_PAGES = pages.length
