/**
 * What search engines show for each page: the title (the layout adds " | La Beauté") and the
 * description under it. Each is written for the searches that page should be found by
 * ("aesthetic clinic Bradford", "hydrafacial Bradford", …) and stays true to the page.
 *
 * Keep titles under ~48 characters (Google cuts at about 60, and " | La Beauté" adds 12) and
 * descriptions between about 120 and 160.
 */

export interface PageSeo {
  readonly title: string;
  readonly description: string;
}

/** The home page title stands alone, without the " | La Beauté" suffix. */
export const HOME_SEO: PageSeo = {
  title: "Aesthetic Clinic in Bradford | La Beauté",
  description:
    "Advanced skin, body and hair treatments at our Bradford clinic: HydraFacial, dermal fillers, non-surgical facelift, pigmentation and hair regrowth.",
};

export const PAGE_SEO = {
  services: {
    title: "Aesthetic Treatments in Bradford",
    description:
      "Every treatment at La Beauté, Bradford: HydraFacial, dermal fillers, non-surgical facelift, skin pigmentation, fat dissolving and laser hair regrowth.",
  },
  about: {
    title: "About Our Bradford Clinic",
    description:
      "La Beauté is a skin and hair clinic in Bradford built on honest advice, evidence-based treatment and long-term skin health. Meet the clinic and how we work.",
  },
  book: {
    title: "Book a Consultation",
    description:
      "Book your free consultation at La Beauté, 10 North Parade, Bradford: choose your treatment, date and time, and send your booking to us on WhatsApp.",
  },
  contact: {
    title: "Contact Us",
    description:
      "Questions about treatments, pricing or gift vouchers? Call La Beauté on 07894 428853, email info@la-beaute.co.uk or visit us at 10 North Parade, Bradford.",
  },
  faq: {
    title: "Aesthetic Treatment FAQ",
    description:
      "Answers about treatment at La Beauté in Bradford: consultations, pricing, downtime, how results are planned, aftercare, safety and cancellations.",
  },
  blogs: {
    title: "Skin & Hair Blog",
    description:
      "Notes on skin, injectables and hair from the La Beauté clinic team: choosing a treatment, what results to expect, aftercare and protecting your skin.",
  },
  privacy: {
    title: "Privacy Policy",
    description: "How La Beauté collects, uses and protects your personal information.",
  },
  terms: {
    title: "Terms and Conditions",
    description: "The terms for using the La Beauté website and booking treatments.",
  },
  accessibility: {
    title: "Accessibility",
    description:
      "La Beauté's accessibility statement: the standard we work to, what we have done and how to get help.",
  },
} as const satisfies Record<string, PageSeo>;

/** One per treatment, keyed by its URL segment. */
export const SERVICE_SEO = {
  hydrafacial: {
    title: "HydraFacial in Bradford",
    description:
      "HydraFacial at La Beauté, Bradford: cleansing, exfoliation, painless extraction and hydration in one session, with no downtime. Book a free consultation.",
  },
  "dermal-fillers": {
    title: "Dermal Fillers in Bradford",
    description:
      "Dermal fillers at La Beauté, Bradford: hyaluronic acid for lips, cheeks, chin and jawline, placed in small amounts for a natural, balanced result.",
  },
  "non-surgical-facelift": {
    title: "Non-Surgical Facelift in Bradford",
    description:
      "Non-surgical facelift at La Beauté, Bradford: anti-wrinkle treatment, skin boosters and collagen stimulation combined into one costed plan. No downtime.",
  },
  "skin-pigmentation": {
    title: "Pigmentation Treatment in Bradford",
    description:
      "Pigmentation treatment at La Beauté, Bradford: a graded course for melasma, sun damage and post-acne marks, safe for all skin tones. Free consultation.",
  },
  "fat-dissolving": {
    title: "Fat Dissolving Injections in Bradford",
    description:
      "Fat dissolving injections at La Beauté, Bradford: injectable lipolysis for a double chin, jowls and other small, stubborn pockets. Book a consultation.",
  },
  "laser-hair-regrowth": {
    title: "Hair Regrowth Treatment in Bradford",
    description:
      "Laser hair regrowth at La Beauté, Bradford: low-level laser therapy and scalp micro-needling for thinning hair, for men and women. Free consultation.",
  },
  "lip-pigmentation": {
    title: "Lip Pigmentation in Bradford",
    description:
      "Lip pigmentation at La Beauté, Bradford: semi-permanent colour that evens out dark or uneven lips and keeps them looking like your own. Book a patch test.",
  },
  "under-eye-treatment": {
    title: "Under-Eye Treatment in Bradford",
    description:
      "Under-eye treatment at La Beauté, Bradford: skin boosters and tear-trough filler for dark circles, hollows and fine lines. Free consultation first.",
  },
  "skin-assessment": {
    title: "Skin Assessment in Bradford",
    description:
      "Professional skin assessment at La Beauté, Bradford: a diagnostic scan of hydration, pigment, pores and texture, with a written plan you can act on.",
  },
  "mole-removal": {
    title: "Mole Removal in Bradford",
    description:
      "Cosmetic mole removal at La Beauté, Bradford: benign moles removed by cautery, laser or minor excision under local anaesthetic. Assessed before treatment.",
  },
  "melasma-treatment": {
    title: "Melasma Treatment in Bradford",
    description:
      "Melasma treatment at La Beauté, Bradford: a gentle, graded course for hormonal pigmentation, safe for every skin tone. Book a free consultation.",
  },
  "stretch-mark-treatment": {
    title: "Stretch Mark Treatment in Bradford",
    description:
      "Stretch mark treatment at La Beauté, Bradford: micro-needling, laser and radiofrequency to soften new and old striae. Honest advice on what is possible.",
  },
  "skin-tag-removal": {
    title: "Skin Tag Removal in Bradford",
    description:
      "Skin tag removal at La Beauté, Bradford: quick, clean cautery removal from the neck, underarms and eyelids, usually in one short appointment.",
  },
  "hair-consultation": {
    title: "Hair Loss Consultation in Bradford",
    description:
      "Hair and scalp consultation at La Beauté, Bradford: scalp imaging and an honest diagnosis of thinning or shedding before any treatment is recommended.",
  },
  "micro-needling": {
    title: "Micro-Needling in Bradford",
    description:
      "Micro-needling at La Beauté, Bradford: collagen induction for acne scarring, open pores and fine lines, with PRP available. Safe for all skin tones.",
  },
} as const satisfies Record<string, PageSeo>;
