import { createServicePage } from "./create-service-page";

/** Page content for Skin Pigmentation (/services/skin-pigmentation). */
export const SKIN_PIGMENTATION_PAGE = createServicePage("skin-pigmentation", {
  tagline: "Even TONE, treated patiently and with CARE.",
  specs: [
    { label: "Appointment length", value: "30, 45 or 60 minutes" },
    { label: "Course", value: "Usually 4 to 6 sessions, 3 to 4 weeks apart" },
    { label: "Focus", value: "Melasma, sun damage, post-acne marks, uneven tone" },
    { label: "Best for", value: "All skin tones, including deeper skin" },
  ],
  feelings: ["even", "brighter", "reassured"],
  steps: [
    {
      title: "Find the cause",
      body: "Pigmentation has many causes. We assess the pattern, your history and your routine before choosing anything, because treating the wrong cause can make it worse.",
    },
    {
      title: "Prepare the skin",
      body: "Most plans begin with two to four weeks of homecare to calm the skin and reduce the risk of rebound pigmentation.",
    },
    {
      title: "Treat in a course",
      body: "In-clinic sessions are spaced three to four weeks apart and kept deliberately gentle, with the strength adjusted to how your skin responded last time.",
    },
    {
      title: "Protect the result",
      body: "Daily SPF 50 and a maintenance routine are part of the plan, not an extra. Without them pigmentation returns.",
    },
  ],
  details: [
    {
      title: "can melasma be cured?",
      body: "Melasma is managed rather than cured. With the right plan it can be made much lighter and kept that way, but sun, heat and hormones can bring it back.",
    },
    {
      title: "how many sessions will I need?",
      body: "Usually four to six, three to four weeks apart. Post-acne marks often clear sooner than melasma.",
    },
    {
      title: "is it safe for darker skin?",
      body: "Yes, when the right approach is chosen. Deeper skin tones carry a higher risk of post-inflammatory pigmentation, so we treat gently and build slowly rather than using aggressive settings.",
    },
    {
      title: "what is the downtime?",
      body: "Expect redness for a few hours and light flaking for two to three days, depending on the treatment used.",
    },
    {
      title: "what should I avoid?",
      body: "No sunbeds, no unprotected sun and no hot saunas or steam during the course. Stop retinoids and acids for three days before each session.",
    },
    {
      title: "is it right for everyone?",
      body: "Tell us if you are pregnant or breastfeeding, taking roaccutane or photosensitising medication, or if you have an active skin infection in the area. Any new, changing or irregular mark is checked before anything is treated.",
    },
  ],
  pairings: ["hydrafacial", "non-surgical-facelift"],
  reviews: [],
});
