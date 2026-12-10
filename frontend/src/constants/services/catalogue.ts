import { PHOTOS } from "@/constants/photos";
import type { FeaturedService, Service } from "@/types/service";

/** Home-page treatment cards. */
export const FEATURED_SERVICES: readonly FeaturedService[] = [
  {
    title: "glow",
    name: "HydraFacial",
    description: "Deep cleansing, exfoliation and hydration in one session.",
    duration: "45 min",
    href: "/services/hydrafacial",
    imageSrc: PHOTOS.hydrafacial.src,
  },
  {
    title: "define",
    name: "Dermal Fillers",
    description: "Subtle volume and definition that still looks like you.",
    duration: "45 min",
    href: "/services/dermal-fillers",
    imageSrc: PHOTOS.dermalFillers.src,
  },
  {
    title: "restore",
    name: "Laser Hair Regrowth",
    description: "Low-level laser therapy for thinning hair and a healthier scalp.",
    duration: "45 min",
    href: "/services/laser-hair-regrowth",
    imageSrc: PHOTOS.laserHairRegrowth.src,
  },
];

/**
 * The full treatment menu (navbar Services panel), grouped as Face, Body and Hair. Each
 * treatment has its own photograph in `constants/photos.ts`; change one there and every
 * card, menu and page follows.
 */
export const SERVICES: readonly Service[] = [
  {
    code: "T—01",
    name: "HydraFacial",
    description:
      "A medical-grade facial that cleanses, exfoliates, extracts and hydrates in one pass, finishing with serums chosen for your skin.",
    category: "face",
    href: "/services/hydrafacial",
    imageSrc: PHOTOS.hydrafacial.src,
    imageAlt: PHOTOS.hydrafacial.alt,
    durations: [30, 45, 60],
    keywords: ["facial", "glow", "acne", "congestion", "blackheads", "dull skin", "hydration"],
  },
  {
    code: "T—02",
    name: "Dermal Fillers",
    description:
      "Hyaluronic acid placed with precision to restore volume, soften folds and balance the lips, cheeks, chin or jawline.",
    category: "face",
    href: "/services/dermal-fillers",
    imageSrc: PHOTOS.dermalFillers.src,
    imageAlt: PHOTOS.dermalFillers.alt,
    durations: [30, 45],
    keywords: ["lips", "cheeks", "chin", "jawline", "volume", "filler", "lines", "folds"],
  },
  {
    code: "T—03",
    name: "Non-Surgical Facelift",
    description:
      "Our signature lift: anti-wrinkle work, skin boosters and collagen stimulation combined into one plan, with no surgery and no downtime.",
    category: "face",
    href: "/services/non-surgical-facelift",
    imageSrc: PHOTOS.nonSurgicalFacelift.src,
    imageAlt: PHOTOS.nonSurgicalFacelift.alt,
    durations: [45, 60, 90],
    keywords: ["facelift", "anti-ageing", "wrinkles", "sagging", "lift", "collagen", "signature"],
  },
  {
    code: "T—04",
    name: "Skin Pigmentation",
    description:
      "A graded course for melasma, sun damage and post-acne marks, pairing in-clinic treatment with a homecare routine.",
    category: "body",
    href: "/services/skin-pigmentation",
    imageSrc: PHOTOS.skinPigmentation.src,
    imageAlt: PHOTOS.skinPigmentation.alt,
    durations: [30, 45, 60],
    keywords: ["melasma", "pigmentation", "dark spots", "sun damage", "acne marks", "tone"],
  },
  {
    code: "T—05",
    name: "Fat Dissolving",
    description:
      "Injectable lipolysis for small, stubborn pockets such as a double chin, the jowls or the flanks.",
    category: "body",
    href: "/services/fat-dissolving",
    imageSrc: PHOTOS.fatDissolving.src,
    imageAlt: PHOTOS.fatDissolving.alt,
    durations: [30, 45],
    keywords: ["double chin", "jowls", "contour", "lipolysis", "fat", "flanks", "slimming"],
  },
  {
    code: "T—06",
    name: "Laser Hair Regrowth",
    description:
      "Low-level laser therapy with scalp micro-needling, for thinning hair, a receding hairline and scalp health.",
    category: "hair",
    href: "/services/laser-hair-regrowth",
    imageSrc: PHOTOS.laserHairRegrowth.src,
    imageAlt: PHOTOS.laserHairRegrowth.alt,
    durations: [30, 45, 60],
    keywords: ["hair loss", "thinning", "regrowth", "scalp", "laser", "hairline", "micro-needling"],
  },
];
