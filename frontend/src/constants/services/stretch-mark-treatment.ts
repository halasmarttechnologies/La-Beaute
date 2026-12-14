import { createServicePage } from "./create-service-page";

/** Page content for Stretch Mark Treatment (/services/stretch-mark-treatment). */
export const STRETCH_MARK_TREATMENT_PAGE = createServicePage("stretch-mark-treatment", {
  tagline: "Softer TEXTURE, a quieter line.",
  specs: [
    { label: "Appointment length", value: "45, 60 or 90 minutes" },
    { label: "Comfort", value: "Numbing cream where it is needed" },
    { label: "Focus", value: "Stomach, thighs, hips, arms and chest" },
    { label: "Best for", value: "New red marks and old silver ones" },
  ],
  feelings: ["smoother", "firmer", "evener"],
  steps: [
    {
      title: "Look at what stage they are",
      body: "Red or purple marks are new and respond best. Silver-white marks are mature and take longer. We will tell you which you have and what that realistically means.",
    },
    {
      title: "Pick the method",
      body: "Micro-needling for texture and depth, radiofrequency where laxity comes into it, laser for colour. Often a combination across a course rather than one thing.",
    },
    {
      title: "Work through a course",
      body: "Sessions four to six weeks apart, so collagen has time to rebuild between them. Four to six is typical.",
    },
    {
      title: "Keep the skin supported",
      body: "Hydration, SPF on anything exposed, and a home routine between visits. The skin does the repairing; we are only prompting it.",
    },
  ],
  details: [
    {
      title: "can stretch marks be removed completely?",
      body: "No. They are scars in the dermis and no treatment erases them. What is realistic is making them flatter, closer to your skin tone and much less noticeable.",
    },
    {
      title: "how much improvement should I expect?",
      body: "Most people see a clear softening over a course of four to six sessions. Newer red marks improve more and faster than old white ones.",
    },
    {
      title: "does it hurt?",
      body: "Micro-needling on the body feels scratchy and warm; numbing cream makes it comfortable. Afterwards it is like mild sunburn for a day or two.",
    },
    {
      title: "when can I treat marks after pregnancy?",
      body: "Wait until you have finished breastfeeding and your weight has settled, usually around six months after birth. Treating while the skin is still changing wastes the sessions.",
    },
    {
      title: "is it safe on darker skin?",
      body: "Yes, with the right choice of device and settings. We avoid approaches that risk pigment changes in deeper tones and will tell you which ones those are.",
    },
    {
      title: "what is the downtime?",
      body: "Redness and pinpoint marks for one to three days. Keep it clean, no gym or swimming for 48 hours, and no sun on the area without cover.",
    },
  ],
  pairings: ["micro-needling", "skin-assessment"],
  // No reviews yet. Add real, verified client reviews here as they come in
  // ({ author, rating, date, title, body }); the page invites visitors to leave
  // one while this list is empty. Never add invented reviews: publishing them as
  // genuine is illegal in many places.
  reviews: [],
});
