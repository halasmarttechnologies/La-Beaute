import type { ServicePageProps } from "@/components/service-page";
import { HOME_BRAND_STORY } from "@/constants/home";
import { PHOTOS } from "@/constants/photos";

/**
 * Content that is the same on every treatment page. Change it here once and all six pages
 * update. Per-treatment content lives in each treatment's own file (e.g. `hydrafacial.ts`).
 */
export const SERVICE_PAGE_SHARED = {
  /** Section headings. */
  headings: {
    outcomes: "how you'll feel",
    details: "good to know",
    pairings: "pairs well with",
    reviews: "reviews",
  },
  gallery: { ...HOME_BRAND_STORY.gallery, heading: "seen at the clinic" },
  /** "What's included" checklist in every treatment hero. */
  included: [
    "A full consultation and skin assessment",
    "A written, costed treatment plan",
    "Treatment by a trained clinician",
    "Aftercare advice and a review appointment",
  ],
  steps: {
    heading: "your appointment",
    items: [
      {
        title: "Consultation",
        body: "We talk through your concerns, your medical history and what you want to change, then assess your skin or scalp in person.",
      },
      {
        title: "Your plan",
        body: "You get an honest recommendation and a written cost before anything is agreed. If a treatment is not right for you, we say so.",
      },
      {
        title: "Your treatment",
        body: "Carried out in a clean, private clinic room, with numbing where it helps and time taken to keep you comfortable.",
      },
      {
        title: "Aftercare and review",
        body: "Written aftercare before you leave, and a review appointment so we can see how the result has settled.",
      },
    ],
  },
  aftercare: {
    heading: "aftercare",
    items: [
      {
        title: "Keep the area clean",
        body: "Leave the treated skin alone for the rest of the day: no make-up, no scrubbing, and no touching with unwashed hands.",
      },
      {
        title: "Keep the day easy",
        body: "Skip the gym, saunas, steam rooms and alcohol for 24 to 48 hours. Protect the area from strong sun and use SPF 50 daily.",
      },
      {
        title: "Call us if you are worried",
        body: "Mild redness or swelling is normal. Contact the clinic straight away if you have increasing pain, a spreading rash, blanching skin or any sign of infection.",
      },
    ],
  },
  gift: {
    heading: "give the gift of confidence",
    body: "Gift vouchers cover any treatment on our menu and arrive beautifully presented, ready to give or to send.",
    action: { label: "Buy a gift voucher", href: "/contact" },
    imageSrc: PHOTOS.afterCare.src,
  },
  /**
   * Photos for the split rows, used in this order. Each page skips its own hero photo, so the
   * same picture never appears twice in a row (see `createServicePage`).
   */
  photos: [
    PHOTOS.consultation.src,
    PHOTOS.treatmentRoom.src,
    PHOTOS.facial.src,
    PHOTOS.skinBoosters.src,
    PHOTOS.scalpAnalysis.src,
    PHOTOS.afterCare.src,
  ],
} as const satisfies Pick<
  ServicePageProps,
  "gallery" | "included" | "steps" | "aftercare" | "gift"
> & {
  headings: Record<string, string>;
  photos: readonly string[];
};
