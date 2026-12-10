import { createServicePage } from "./create-service-page";

/** Page content for HydraFacial (/services/hydrafacial). */
export const HYDRAFACIAL_PAGE = createServicePage("hydrafacial", {
  tagline: "Deep CLEANSING and lasting HYDRATION, in one session.",
  specs: [
    { label: "Appointment length", value: "30, 45 or 60 minutes" },
    { label: "Comfort", value: "No needles, no downtime" },
    { label: "Focus", value: "Face, neck, décolletage and back" },
    { label: "Best for", value: "Dull, congested or dehydrated skin" },
  ],
  feelings: ["clearer", "brighter", "hydrated"],
  steps: [
    {
      title: "Skin assessment first",
      body: "Your clinician looks at your skin, asks about your routine and any sensitivities, then chooses the serums for your session.",
    },
    {
      title: "Cleanse and exfoliate",
      body: "A gentle resurfacing step lifts dead skin and prepares the surface so everything that follows can work.",
    },
    {
      title: "Extract and hydrate",
      body: "Painless vortex suction clears congestion from the pores, then hydrating serums are drawn into the skin.",
    },
    {
      title: "Protect",
      body: "Antioxidants, peptides and SPF finish the treatment. You can wear make-up the same day if you want to.",
    },
  ],
  details: [
    {
      title: "does a HydraFacial hurt?",
      body: "No. Most people describe it as a cool, slightly scratchy massage. There are no needles and nothing that stings.",
    },
    {
      title: "when will I see a difference?",
      body: "Straight away. Skin usually looks brighter and feels smoother as you leave, and the glow builds over the next few days.",
    },
    {
      title: "how often should I have one?",
      body: "Every four to six weeks keeps the result steady. For acne or heavy congestion we often start with a short course closer together.",
    },
    {
      title: "can I have one before an event?",
      body: "Yes. There is no downtime, so it suits the week of a wedding or a shoot. If it is your first, book it a few days ahead rather than the morning of.",
    },
    {
      title: "what should I avoid beforehand?",
      body: "Stop retinoids and acid exfoliants for three days, and leave at least two weeks after waxing, laser or a peel on the same area.",
    },
    {
      title: "is it right for everyone?",
      body: "It suits most skin types, including sensitive skin. Tell us if you have active cold sores, sunburn, an open wound, rosacea in flare or if you are pregnant, and we will adapt or postpone the treatment.",
    },
  ],
  pairings: ["skin-pigmentation", "non-surgical-facelift"],
  // No reviews yet. Add real, verified client reviews here as they come in
  // ({ author, rating, date, title, body }); the page invites visitors to leave
  // one while this list is empty. Never add invented reviews: publishing them as
  // genuine is illegal in many places.
  reviews: [],
});
