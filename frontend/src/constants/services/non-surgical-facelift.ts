import { createServicePage } from "./create-service-page";

/** Page content for the Non-Surgical Facelift (/services/non-surgical-facelift). */
export const NON_SURGICAL_FACELIFT_PAGE = createServicePage("non-surgical-facelift", {
  tagline: "A considered LIFT, with no surgery and no DOWNTIME.",
  specs: [
    { label: "Appointment length", value: "45, 60 or 90 minutes" },
    { label: "Approach", value: "Anti-wrinkle, skin boosters and collagen stimulation" },
    { label: "Focus", value: "Brow, mid-face, jawline and neck" },
    { label: "Results", value: "Build over 6 to 12 weeks" },
  ],
  feelings: ["lifted", "smoother", "rested"],
  steps: [
    {
      title: "Full assessment",
      body: "We map where volume has been lost, where the skin has loosened and where muscle movement is doing the most work.",
    },
    {
      title: "Your plan, costed",
      body: "You leave the consultation with a written plan, staged across appointments, and the total cost in front of you.",
    },
    {
      title: "Treatment in stages",
      body: "Each appointment treats one layer: relaxing, supporting, then stimulating your own collagen. Nothing is rushed into a single visit.",
    },
    {
      title: "Review and maintain",
      body: "We review at two weeks and again at three months, then plan maintenance so the result holds without ever looking done.",
    },
  ],
  details: [
    {
      title: "is this really a facelift?",
      body: "No. It is a combination of injectable and skin treatments that lifts and firms the appearance of the face. It does not remove skin, and it does not replace surgery for significant laxity. We will tell you honestly if surgery would serve you better.",
    },
    {
      title: "how long until I see it?",
      body: "Anti-wrinkle work settles in two weeks. Collagen stimulation builds over six to twelve weeks, so the fullest result comes later than the first appointment.",
    },
    {
      title: "how long does it last?",
      body: "Most people maintain the result with appointments every four to six months. The plan we write tells you what yours will need.",
    },
    {
      title: "what is the downtime?",
      body: "Redness and small raised marks for a few hours, and the chance of bruising for a few days. Most people return to work the same day.",
    },
    {
      title: "how much does it cost?",
      body: "It depends on which areas are treated and over how many appointments. You get the full cost in writing at the consultation, and the consultation itself is free.",
    },
    {
      title: "is it right for everyone?",
      body: "Not during pregnancy or breastfeeding, during an active skin infection, or with certain neuromuscular conditions. Tell us about blood thinners, autoimmune conditions and any previous treatment, including permanent filler or threads.",
    },
  ],
  pairings: ["dermal-fillers", "skin-pigmentation"],
  reviews: [],
});
