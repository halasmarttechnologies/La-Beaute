import type { StillImage } from "@/types/image";

/** A photograph and what it shows, for pages where the photo is content, not decoration. */
export interface Photo extends StillImage {
  readonly alt: string;
}

/**
 * Every photograph on the site, in one place, mirroring `public/images/`:
 *
 * - `treatments/` — one photo per treatment on the menu.
 * - `details/` — close-ups used across editorial rows, banners and the gallery.
 * - `icons/` — the line-art treatment marks of `ICONS`, below.
 *
 * Pages reference these entries instead of writing paths, so a photo is swapped once here
 * and changes everywhere it appears. The declared size is checked against the file on disk
 * by `tests/constants/photos.test.ts`, which also fails if a file is in `public/images`
 * without an entry here.
 *
 * Photographs are stored exactly as delivered (high-quality JPEG, no metadata
 * beyond a colour profile): next/image re-encodes every photo for each screen anyway, so a
 * second compression here would only lose detail. Visitors never download these files.
 *
 * Replacing a photo: give the new file a NEW name (the old name stays in visitors' browser
 * caches for 30 days), and update the entry's `src`, size and `alt`. See "Adding or
 * replacing a photo" in documentation/architecture/frontend-architecture.md.
 */
export const PHOTOS = {
  /** A device drawn across the cheek, mask on, lying back. */
  hydrafacial: {
    src: "/images/treatments/hydrafacial.jpg",
    width: 2000,
    height: 1336,
    alt: "A practitioner guiding a handheld facial device across the cheek of a client lying back with a treatment mask on",
  },
  /** Syringe and cotton pad held at the cheek. */
  dermalFillers: {
    src: "/images/treatments/dermal-fillers.jpg",
    width: 2000,
    height: 1336,
    alt: "A practitioner in gloves holding a fine syringe and a cotton pad beside the cheek of a client lying back",
  },
  /** A fine syringe held to the brow, client looking ahead. */
  nonSurgicalFacelift: {
    src: "/images/treatments/non-surgical-facelift.jpg",
    width: 2000,
    height: 1336,
    alt: "Gloved hands holding a fine syringe to a client's forehead as she looks ahead",
  },
  /** The face mapped with a pen before treatment. */
  skinPigmentation: {
    src: "/images/treatments/skin-pigmentation.jpg",
    width: 2000,
    height: 1336,
    alt: "A practitioner marking the contours of a client's face with a pen before treatment",
  },
  /** An injection under the chin and jawline. */
  fatDissolving: {
    src: "/images/treatments/fat-dissolving.jpg",
    width: 2000,
    height: 1336,
    alt: "A practitioner in red gloves treating the area under a client's chin and jawline",
  },
  /** The hair parted to reach the scalp. */
  laserHairRegrowth: {
    src: "/images/treatments/laser-hair-regrowth.jpg",
    width: 2000,
    height: 1336,
    alt: "A practitioner parting a seated client's hair to treat the scalp underneath",
  },

  /** Lips prepared before pigmentation work. */
  lipPigmentation: {
    src: "/images/treatments/lip-pigmentation.jpg",
    width: 2000,
    height: 1336,
    alt: "A practitioner preparing a client's lips for treatment, the client lying back",
  },
  /** A fine needle under the eye, lying back. */
  underEyeTreatment: {
    src: "/images/treatments/under-eye-treatment.jpg",
    width: 2000,
    height: 1336,
    alt: "A practitioner in gloves treating the skin beneath a client's eye with a fine needle",
  },
  /** A mole read through a hand lens. */
  moleRemoval: {
    src: "/images/treatments/mole-removal.jpg",
    width: 2000,
    height: 1336,
    alt: "A clinician examining a mole on a client's shoulder through a hand lens",
  },
  /** The neck checked through a magnifier. */
  skinTagRemoval: {
    src: "/images/treatments/skin-tag-removal.jpg",
    width: 2000,
    height: 1336,
    alt: "A clinician examining the skin on a client's neck through a magnifier",
  },
  /** Patches on the cheek, pointed out in daylight. */
  melasmaTreatment: {
    src: "/images/treatments/melasma-treatment.jpg",
    width: 2000,
    height: 1336,
    alt: "A clinician pointing out an area of pigmentation on a client's cheek",
  },
  /** The pen drawn across the forehead. */
  microNeedling: {
    src: "/images/treatments/micro-needling.jpg",
    width: 2000,
    height: 1336,
    alt: "A practitioner guiding a micro-needling pen across a client's forehead",
  },
  /** Stretch marks across the skin, close up. */
  stretchMarks: {
    src: "/images/treatments/stretch-marks.jpg",
    width: 1500,
    height: 1002,
    alt: "A close view of stretch marks across the skin",
  },

  /** A jawline read by hand at the start of a consultation. */
  consultation: {
    src: "/images/details/consultation.jpg",
    width: 2000,
    height: 1336,
    alt: "A practitioner assessing a client's jawline during a consultation",
  },
  /** A syringe above the temple, seen from above. */
  skinBoosters: {
    src: "/images/details/skin-boosters.jpg",
    width: 2000,
    height: 1336,
    alt: "Gloved hands holding a syringe above the temple of a client lying back, seen from above",
  },
  /** The room itself: daylight, white linen, one device. */
  treatmentRoom: {
    src: "/images/details/treatment-room.jpg",
    width: 1290,
    height: 1219,
    alt: "A practitioner working with a skin device over a client in a bright treatment room",
  },
  /** Afterwards, outdoors, nothing to hide. */
  afterCare: {
    src: "/images/details/after-care.jpg",
    width: 1076,
    height: 1462,
    alt: "A client smiling outdoors in a hat and coat on an autumn afternoon",
  },
  /** Hands reading the cheeks and jaw during a facial. */
  facial: {
    src: "/images/details/facial.jpg",
    width: 2000,
    height: 1336,
    alt: "A practitioner's hands working across a client's cheeks and jaw during a facial",
  },
  /** Gloved hands reading the skin along the jaw. */
  skinAssessment: {
    src: "/images/details/skin-assessment.jpg",
    width: 2000,
    height: 1336,
    alt: "A clinician in gloves examining the skin along a client's cheek and jaw",
  },
  /** A syringe of plasma held beside the cheek. */
  plasmaTreatment: {
    src: "/images/details/plasma-treatment.jpg",
    width: 2000,
    height: 1336,
    alt: "A gloved hand holding a syringe of plasma beside a client's cheek",
  },
  /** Skin read through a magnifying lens. */
  skinCheck: {
    src: "/images/details/skin-check.jpg",
    width: 2000,
    height: 1336,
    alt: "A clinician examining a client's skin through a magnifying lens",
  },
  /** A scalp camera held against the hair. */
  scalpAnalysis: {
    src: "/images/details/scalp-analysis.jpg",
    width: 2000,
    height: 1336,
    alt: "A practitioner holding a scalp analysis camera against a seated client's hair",
  },
  /** The scalp treated along a parting. */
  scalpTreatment: {
    src: "/images/details/scalp-treatment.jpg",
    width: 2000,
    height: 1336,
    alt: "A practitioner in gloves treating the scalp along a client's parting",
  },
  /** An injection into the scalp, seated. */
  scalpInjection: {
    src: "/images/details/scalp-injection.jpg",
    width: 2000,
    height: 1336,
    alt: "A practitioner injecting the scalp of a seated client through a parting in her hair",
  },
  /** Afterwards, outdoors among autumn leaves. */
  afterGlow: {
    src: "/images/details/after-glow.jpg",
    width: 1076,
    height: 1462,
    alt: "A client smiling outdoors among autumn leaves",
  },
} as const satisfies Record<string, Photo>;

/**
 * Line-art treatment marks in brand black on white, one per featured treatment. A service card
 * shows its mark at rest and fades to the photograph on hover, so the two must read as a pair.
 * Shown small and never cropped, unlike a photograph.
 */
export const ICONS = {
  hydrafacial: { src: "/images/icons/hydrafacial-mark.webp", width: 640, height: 645 },
  dermalFillers: { src: "/images/icons/dermal-fillers-mark.webp", width: 640, height: 299 },
  laserHairRegrowth: {
    src: "/images/icons/laser-hair-regrowth-mark.webp",
    width: 640,
    height: 482,
  },
} as const satisfies Record<string, StillImage>;
