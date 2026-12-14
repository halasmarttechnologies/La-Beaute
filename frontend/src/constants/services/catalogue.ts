import { ICONS, PHOTOS } from "@/constants/photos";
import type { FeaturedService, Service } from "@/types/service";

/** Home-page treatment cards. */
export const FEATURED_SERVICES: readonly FeaturedService[] = [
  {
    title: "glow",
    name: "HydraFacial",
    description: "Deep cleansing, exfoliation and hydration in one session.",
    duration: "45 min",
    href: "/services/hydrafacial",
    iconSrc: ICONS.hydrafacial.src,
    imageSrc: PHOTOS.hydrafacial.src,
  },
  {
    title: "define",
    name: "Dermal Fillers",
    description: "Subtle volume and definition that still looks like you.",
    duration: "45 min",
    href: "/services/dermal-fillers",
    iconSrc: ICONS.dermalFillers.src,
    imageSrc: PHOTOS.dermalFillers.src,
  },
  {
    title: "restore",
    name: "Laser Hair Regrowth",
    description: "Low-level laser therapy for thinning hair and a healthier scalp.",
    duration: "45 min",
    href: "/services/laser-hair-regrowth",
    iconSrc: ICONS.laserHairRegrowth.src,
    imageSrc: PHOTOS.laserHairRegrowth.src,
  },
];

/**
 * The full treatment menu (navbar Services panel), grouped as Face, Body and Hair, in the
 * clinic's own order. Each treatment has its own photograph in `constants/photos.ts`; change
 * one there and every card, menu and page follows.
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
    keywords: ["facial", "glow", "pores", "blackheads", "acne", "dull skin", "dehydrated"],
  },
  {
    code: "T—02",
    name: "Fat Dissolving",
    description:
      "Injectable lipolysis for small, stubborn pockets such as a double chin, the jowls or the flanks.",
    category: "face",
    href: "/services/fat-dissolving",
    imageSrc: PHOTOS.fatDissolving.src,
    imageAlt: PHOTOS.fatDissolving.alt,
    durations: [30, 45],
    keywords: ["double chin", "jawline", "chin", "contour", "lipolysis", "kybella"],
  },
  {
    code: "T—03",
    name: "Dermal Fillers",
    description:
      "Hyaluronic acid placed with precision to restore volume, soften folds and balance the lips, cheeks, chin or jawline.",
    category: "face",
    href: "/services/dermal-fillers",
    imageSrc: PHOTOS.dermalFillers.src,
    imageAlt: PHOTOS.dermalFillers.alt,
    durations: [30, 45, 60],
    keywords: ["lips", "cheeks", "jawline", "chin", "volume", "nasolabial", "filler"],
  },
  {
    code: "T—04",
    name: "Lip Pigmentation",
    description:
      "Semi-permanent pigment that evens out lip tone and restores a soft, natural colour without daily lipstick.",
    category: "face",
    href: "/services/lip-pigmentation",
    imageSrc: PHOTOS.lipPigmentation.src,
    imageAlt: PHOTOS.lipPigmentation.alt,
    durations: [90],
    keywords: ["lip tint", "dark lips", "lip blush", "uneven lips", "lip colour", "smoker lips"],
  },
  {
    code: "T—05",
    name: "Non-Surgical Facelift",
    description:
      "Our signature lift: anti-wrinkle work, skin boosters and collagen stimulation combined into one plan, with no surgery.",
    category: "face",
    href: "/services/non-surgical-facelift",
    imageSrc: PHOTOS.nonSurgicalFacelift.src,
    imageAlt: PHOTOS.nonSurgicalFacelift.alt,
    durations: [45, 60, 90],
    keywords: ["sagging", "jowls", "lift", "tightening", "anti-wrinkle", "collagen", "botox"],
  },
  {
    code: "T—06",
    name: "Skin Pigmentation",
    description:
      "A graded course for sun damage, dark patches and post-acne marks, pairing in-clinic treatment with a home routine.",
    category: "face",
    href: "/services/skin-pigmentation",
    imageSrc: PHOTOS.skinPigmentation.src,
    imageAlt: PHOTOS.skinPigmentation.alt,
    durations: [30, 45, 60],
    keywords: ["dark spots", "sun damage", "hyperpigmentation", "uneven tone", "acne marks"],
  },
  {
    code: "T—07",
    name: "Under-Eye Treatment",
    description:
      "Hydration, skin boosters or filler for dark circles, hollows and fine lines, chosen once we know what is causing them.",
    category: "face",
    href: "/services/under-eye-treatment",
    imageSrc: PHOTOS.underEyeTreatment.src,
    imageAlt: PHOTOS.underEyeTreatment.alt,
    durations: [30, 45],
    keywords: ["dark circles", "eye bags", "tear trough", "hollows", "puffiness", "tired eyes"],
  },
  {
    code: "T—08",
    name: "Skin Assessment",
    description:
      "A full diagnostic read of your skin — hydration, pigment, pores and texture — and the plan that follows from it.",
    category: "face",
    href: "/services/skin-assessment",
    imageSrc: PHOTOS.skinAssessment.src,
    imageAlt: PHOTOS.skinAssessment.alt,
    durations: [30, 45],
    keywords: ["consultation", "skin analysis", "skin type", "diagnosis", "scan", "advice"],
  },
  {
    code: "T—09",
    name: "Mole Removal",
    description:
      "Cosmetic removal of a checked, benign mole by cautery, laser or minor excision, with the scar kept as quiet as possible.",
    category: "face",
    href: "/services/mole-removal",
    imageSrc: PHOTOS.moleRemoval.src,
    imageAlt: PHOTOS.moleRemoval.alt,
    durations: [30, 45],
    keywords: ["mole", "beauty spot", "naevus", "removal", "cautery", "excision"],
  },
  {
    code: "T—10",
    name: "Melasma Treatment",
    description:
      "A slow, careful course for hormonal pigmentation, built around your skin tone and the triggers behind it.",
    category: "body",
    href: "/services/melasma-treatment",
    imageSrc: PHOTOS.melasmaTreatment.src,
    imageAlt: PHOTOS.melasmaTreatment.alt,
    durations: [30, 45, 60],
    keywords: ["melasma", "chloasma", "pregnancy mask", "hormonal pigmentation", "dark patches"],
  },
  {
    code: "T—11",
    name: "Stretch Mark Treatment",
    description:
      "Micro-needling, laser or radiofrequency to soften the look of striae, whether they are new and red or old and silver.",
    category: "body",
    href: "/services/stretch-mark-treatment",
    imageSrc: PHOTOS.stretchMarks.src,
    imageAlt: PHOTOS.stretchMarks.alt,
    durations: [45, 60, 90],
    keywords: ["stretch marks", "striae", "pregnancy", "weight loss", "scarring", "texture"],
  },
  {
    code: "T—12",
    name: "Skin Tag Removal",
    description:
      "Quick, clean removal of skin tags from the neck, underarms or eyelids, usually in a single short appointment.",
    category: "body",
    href: "/services/skin-tag-removal",
    imageSrc: PHOTOS.skinTagRemoval.src,
    imageAlt: PHOTOS.skinTagRemoval.alt,
    durations: [30],
    keywords: ["skin tag", "tag removal", "neck", "underarm", "eyelid", "cautery"],
  },
  {
    code: "T—13",
    name: "Hair Consultation",
    description:
      "A scalp and hair assessment that finds the cause of thinning or shedding before any treatment is recommended.",
    category: "hair",
    href: "/services/hair-consultation",
    imageSrc: PHOTOS.scalpAnalysis.src,
    imageAlt: PHOTOS.scalpAnalysis.alt,
    durations: [30],
    keywords: ["hair loss", "thinning", "shedding", "scalp", "consultation", "trichology"],
  },
  {
    code: "T—14",
    name: "Laser Hair Regrowth",
    description:
      "Low-level laser therapy, on its own or with scalp micro-needling, for thinning hair and a receding hairline.",
    category: "hair",
    href: "/services/laser-hair-regrowth",
    imageSrc: PHOTOS.laserHairRegrowth.src,
    imageAlt: PHOTOS.laserHairRegrowth.alt,
    durations: [30, 45, 60],
    keywords: ["hair loss", "thinning", "regrowth", "laser", "hairline", "scalp health"],
  },
  {
    code: "T—15",
    name: "Micro-Needling",
    description:
      "Controlled micro-channels that rebuild collagen, for acne scarring, open pores, fine lines and uneven texture.",
    category: "hair",
    href: "/services/micro-needling",
    imageSrc: PHOTOS.microNeedling.src,
    imageAlt: PHOTOS.microNeedling.alt,
    durations: [45, 60],
    keywords: ["acne scars", "scarring", "pores", "texture", "collagen", "dermapen", "prp"],
  },
];
