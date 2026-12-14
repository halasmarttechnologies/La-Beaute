import { createServicePage } from "./create-service-page";

/** Page content for Melasma Treatment (/services/melasma-treatment). */
export const MELASMA_TREATMENT_PAGE = createServicePage("melasma-treatment", {
  tagline: "Melasma, treated SLOWLY and safely.",
  specs: [
    { label: "Appointment length", value: "30, 45 or 60 minutes" },
    { label: "Comfort", value: "Mild tingling at most" },
    { label: "Focus", value: "Cheeks, forehead, upper lip and jaw" },
    { label: "Best for", value: "Hormonal pigmentation, every skin tone" },
  ],
  feelings: ["evener", "brighter", "calmer"],
  steps: [
    {
      title: "Confirm it is melasma",
      body: "Melasma, sun damage and post-inflammatory marks look alike and respond differently. We look at the pattern, the depth and your history before treating anything.",
    },
    {
      title: "Calm first, lighten second",
      body: "Melasma flares when skin is irritated, so the first weeks are about barrier repair, pigment-blocking actives and daily SPF rather than anything aggressive.",
    },
    {
      title: "Treat in low doses",
      body: "Gentle pigment peels or conservative micro-needling, spaced out and kept deliberately mild. Strong settings make melasma worse, not better.",
    },
    {
      title: "Hold the result",
      body: "Melasma is managed, not cured. Maintenance visits and year-round sun protection are what keep it from coming back each summer.",
    },
  ],
  details: [
    {
      title: "can melasma be cured?",
      body: "No, and anyone who tells you otherwise is selling something. It can be faded a long way and kept quiet, but it is a condition you manage rather than finish.",
    },
    {
      title: "how long before I see a change?",
      body: "Usually three to six sessions over a few months, alongside home care. Progress is gradual on purpose.",
    },
    {
      title: "is it safe on darker skin?",
      body: "Yes, when the settings and products are chosen for your skin tone. Deeper tones are more prone to rebound pigmentation, so we go slower and avoid high-energy lasers.",
    },
    {
      title: "what triggers it?",
      body: "Sun and heat above all, then hormones — pregnancy, the pill, HRT — and sometimes certain medications. Friction from rubbing or harsh scrubs makes it worse.",
    },
    {
      title: "can I have this while pregnant?",
      body: "We will not use most actives or peels in pregnancy or while breastfeeding. We can help with sun protection and a safe routine, then start treatment later.",
    },
    {
      title: "what do I have to do at home?",
      body: "Broad-spectrum SPF 50 every day, reapplied, in every season. Without that, in-clinic treatment is money spent for nothing.",
    },
  ],
  pairings: ["skin-pigmentation", "skin-assessment"],
  // No reviews yet. Add real, verified client reviews here as they come in
  // ({ author, rating, date, title, body }); the page invites visitors to leave
  // one while this list is empty. Never add invented reviews: publishing them as
  // genuine is illegal in many places.
  reviews: [],
});
