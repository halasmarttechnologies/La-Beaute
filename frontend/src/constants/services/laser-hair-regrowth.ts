import { createServicePage } from "./create-service-page";

/** Page content for Laser Hair Regrowth (/services/laser-hair-regrowth). */
export const LASER_HAIR_REGROWTH_PAGE = createServicePage("laser-hair-regrowth", {
  tagline: "Thicker HAIR starts with a healthier SCALP.",
  specs: [
    { label: "Appointment length", value: "30, 45 or 60 minutes" },
    { label: "Course", value: "6 to 8 sessions, 2 to 4 weeks apart" },
    { label: "Focus", value: "Thinning crown, widening parting, receding hairline" },
    { label: "Best for", value: "Early and moderate thinning, men and women" },
  ],
  feelings: ["thicker", "stronger", "hopeful"],
  steps: [
    {
      title: "Hair and scalp consultation",
      body: "We examine the scalp under magnification, take baseline photographs and talk through the pattern, the timeline and anything medical behind it.",
    },
    {
      title: "Low-level laser therapy",
      body: "Light at the wavelength that reaches the follicle is passed over the thinning areas. It is painless and warms the scalp slightly.",
    },
    {
      title: "Scalp micro-needling",
      body: "Fine channels are made across the area, with a nourishing solution applied, to stimulate the follicles and improve how well your homecare absorbs.",
    },
    {
      title: "Track the change",
      body: "We photograph the same areas at each review, because month-to-month change is easier to measure than to notice in the mirror.",
    },
  ],
  details: [
    {
      title: "how long until I see regrowth?",
      body: "Shedding usually slows first, around two to three months in. Visible regrowth takes four to six months, which is simply how fast hair grows.",
    },
    {
      title: "does it work for everyone?",
      body: "It works best on follicles that are thinning rather than gone. Where an area has been completely bald for years there is nothing left to stimulate, and we will tell you that at the consultation.",
    },
    {
      title: "does it hurt?",
      body: "The laser is painless. Micro-needling feels like firm scratching on a numbed scalp, and the scalp can feel tender for a day.",
    },
    {
      title: "do I need to keep going afterwards?",
      body: "Hair loss is ongoing, so maintenance sessions and homecare keep what you gain. Stopping entirely usually means the thinning resumes.",
    },
    {
      title: "what should I avoid?",
      body: "No washing, swimming, sweating heavily or styling products for 24 hours after micro-needling, and keep the scalp out of strong sun.",
    },
    {
      title: "is it right for everyone?",
      body: "Tell us about thyroid conditions, iron deficiency, recent illness, scalp psoriasis or eczema, and any medication you take, as these change the plan. Sudden or patchy loss is assessed before treatment, since it may need a doctor rather than a clinic.",
    },
  ],
  pairings: ["hydrafacial", "skin-pigmentation"],
  reviews: [],
});
