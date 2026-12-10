import type { BlogPost } from "@/components/blog";
import { PHOTOS } from "@/constants/photos";

/**
 * Blog posts, newest first. To publish one, add an entry: it gets its own page at
 * /blogs/<slug> automatically (pre-built at deploy time). General information about skin
 * and hair care, not medical advice.
 */
export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: "how-often-should-you-have-a-hydrafacial",
    title: "How often should you have a HydraFacial?",
    excerpt:
      "Once a month, once a season, or only before an event? A simple guide to finding a rhythm that suits your skin.",
    category: "Guides",
    date: "2026-11-20",
    readingMinutes: 4,
    imageSrc: PHOTOS.facial.src,
    imageAlt: PHOTOS.facial.alt,
    sections: [
      {
        paragraphs: [
          "There is no single right answer: it depends on what your skin is doing and what you want from the treatment. These are the rhythms most of our clients settle into.",
        ],
      },
      {
        heading: "For general maintenance",
        paragraphs: [
          "Every four to six weeks matches the skin's own renewal cycle. It is often enough to keep congestion and dullness from building up, and easy to plan around.",
        ],
      },
      {
        heading: "For acne and congestion",
        paragraphs: [
          "We usually start closer together, every two to three weeks for the first few sessions, then space them out once the skin has settled.",
        ],
      },
      {
        heading: "Before an event",
        paragraphs: [
          "There is no downtime, so a HydraFacial suits the week of a wedding or a shoot. If it is your first one, book it a few days ahead rather than the morning of.",
        ],
      },
    ],
  },
  {
    slug: "fillers-or-a-non-surgical-facelift",
    title: "Fillers or a non-surgical facelift?",
    excerpt:
      "Two very different answers to the same question. Here is how we decide between them at the consultation.",
    category: "Treatments",
    date: "2026-11-06",
    readingMinutes: 3,
    imageSrc: PHOTOS.dermalFillers.src,
    imageAlt: PHOTOS.dermalFillers.alt,
    sections: [
      {
        heading: "Choose dermal fillers if…",
        paragraphs: [
          "one area bothers you: thin lips, flat cheeks, a soft jawline or the lines from nose to mouth. Filler replaces lost volume exactly where it has gone.",
        ],
      },
      {
        heading: "Choose a non-surgical facelift if…",
        paragraphs: [
          "it is the whole face that looks tired rather than one feature. The plan combines anti-wrinkle treatment, skin boosters and collagen stimulation, staged across appointments.",
        ],
      },
      {
        heading: "And sometimes, neither",
        paragraphs: [
          "Where skin has loosened significantly, no injectable will lift it, and we will say so. An honest no is part of what a consultation is for.",
        ],
      },
    ],
  },
  {
    slug: "five-ways-to-protect-your-results",
    title: "Five simple ways to protect your results",
    excerpt:
      "Aftercare is where the result is won or lost. Five habits that keep what you have paid for.",
    category: "Aftercare",
    date: "2026-10-23",
    readingMinutes: 5,
    imageSrc: PHOTOS.skinAssessment.src,
    imageAlt: PHOTOS.skinAssessment.alt,
    sections: [
      {
        heading: "1. Wear SPF 50 every day",
        paragraphs: [
          "All year, not just in summer. Nothing undoes pigmentation treatment faster than unprotected sun.",
        ],
      },
      {
        heading: "2. Leave the area alone",
        paragraphs: [
          "No make-up, scrubbing or picking for the rest of the day after treatment, and wash your hands before touching your face.",
        ],
      },
      {
        heading: "3. Skip the heat",
        paragraphs: [
          "No gym, sauna, steam room or hot yoga for 24 to 48 hours. Heat increases swelling and bruising.",
        ],
      },
      {
        heading: "4. Keep the routine simple",
        paragraphs: [
          "Pause retinoids and acid exfoliants for a few days either side of treatment, then reintroduce them one at a time.",
        ],
      },
      {
        heading: "5. Come to your review",
        paragraphs: [
          "The review appointment is where we see how the result settled and adjust the plan. It is included, so use it.",
        ],
      },
    ],
  },
  {
    slug: "hair-thinning-what-to-know",
    title: "Hair thinning: what to know before you treat it",
    excerpt:
      "When to act, what laser and micro-needling can realistically do, and the timeline to expect.",
    category: "Hair",
    date: "2026-10-09",
    readingMinutes: 4,
    imageSrc: PHOTOS.scalpInjection.src,
    imageAlt: PHOTOS.scalpInjection.alt,
    sections: [
      {
        heading: "Act early",
        paragraphs: [
          "Treatment works on follicles that are thinning, not on ones that are gone. The earlier you start, the more there is to save.",
        ],
      },
      {
        heading: "Rule out the obvious first",
        paragraphs: [
          "Thyroid problems, iron deficiency, recent illness and some medications all cause hair loss. We check for these before planning anything, and a few cases need a GP rather than a clinic.",
        ],
      },
      {
        heading: "Expect months, not weeks",
        paragraphs: [
          "Shedding usually slows at two to three months. Visible regrowth takes four to six, because that is simply how fast hair grows. We photograph the same areas each visit so the change can be measured.",
        ],
      },
    ],
  },
];
