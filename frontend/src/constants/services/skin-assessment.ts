import { createServicePage } from "./create-service-page";

/** Page content for Skin Assessment (/services/skin-assessment). */
export const SKIN_ASSESSMENT_PAGE = createServicePage("skin-assessment", {
  tagline: "Know your SKIN before you spend anything on it.",
  specs: [
    { label: "Appointment length", value: "30 or 45 minutes" },
    { label: "Comfort", value: "Nothing is injected or applied" },
    { label: "Focus", value: "Hydration, pigment, pores and texture" },
    { label: "Best for", value: "Anyone unsure where to start" },
  ],
  feelings: ["informed", "clear", "unhurried"],
  steps: [
    {
      title: "Your history first",
      body: "What you have tried, what reacted, what you are taking, how your skin behaves through the month. Most of the answer is usually in here.",
    },
    {
      title: "Look at the skin properly",
      body: "A diagnostic scan reads hydration, oil, pigment depth, pore size and sun damage, including the damage sitting below the surface that you cannot see yet.",
    },
    {
      title: "Go through the results with you",
      body: "On screen, in plain words. You see what we see, including the parts that are already fine and need nothing.",
    },
    {
      title: "Leave with a written plan",
      body: "What to treat, in what order, what it costs and what it will not fix. Including the option of changing your routine and nothing else.",
    },
  ],
  details: [
    {
      title: "is the assessment free?",
      body: "A consultation before a treatment you are booking is free. A full diagnostic assessment with scanning is a treatment in its own right and is charged as one.",
    },
    {
      title: "will you just sell me treatments?",
      body: "No. A fair number of assessments end with a skincare routine and a recommendation to come back in six months. If nothing we offer will help you, we will say so.",
    },
    {
      title: "how should I turn up?",
      body: "With no make-up if you can, and without exfoliating that morning. If that is not possible we can cleanse the area here.",
    },
    {
      title: "do you keep the images?",
      body: "Only with your consent, and only so we can compare at your review. They are stored as part of your clinical record and never used publicly.",
    },
    {
      title: "how often is it worth repeating?",
      body: "Once a year is plenty for most people, or at the end of a course of treatment so you can see what actually changed.",
    },
    {
      title: "can you tell me what a mole is?",
      body: "No. We can tell you whether something looks worth checking, but diagnosis of a suspicious lesion belongs with your GP or a dermatologist, and we will send you there.",
    },
  ],
  pairings: ["hydrafacial", "skin-pigmentation"],
  // No reviews yet. Add real, verified client reviews here as they come in
  // ({ author, rating, date, title, body }); the page invites visitors to leave
  // one while this list is empty. Never add invented reviews: publishing them as
  // genuine is illegal in many places.
  reviews: [],
});
