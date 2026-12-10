import { createServicePage } from "./create-service-page";

/** Page content for Fat Dissolving (/services/fat-dissolving). */
export const FAT_DISSOLVING_PAGE = createServicePage("fat-dissolving", {
  tagline: "Small, stubborn POCKETS, treated without SURGERY.",
  specs: [
    { label: "Appointment length", value: "30 or 45 minutes" },
    { label: "Course", value: "2 to 4 sessions, 4 to 6 weeks apart" },
    { label: "Focus", value: "Double chin, jowls, flanks, inner thighs" },
    { label: "Best for", value: "Small areas that stay despite diet and training" },
  ],
  feelings: ["defined", "lighter", "pleased"],
  steps: [
    {
      title: "Honest assessment",
      body: "We check whether the area will actually respond. Injectable lipolysis suits small, pinchable pockets, not weight loss, and we will say so if it is not the right treatment for you.",
    },
    {
      title: "Mark and numb",
      body: "The area is mapped and marked while you are sitting upright, then numbed before anything is injected.",
    },
    {
      title: "Treat",
      body: "A grid of small injections is placed across the area. It takes a few minutes and feels like a strong stinging that passes.",
    },
    {
      title: "Swell, then settle",
      body: "The area swells noticeably for several days as the fat breaks down. We review you at four to six weeks and plan the next session.",
    },
  ],
  details: [
    {
      title: "how much swelling should I expect?",
      body: "A lot, and that is normal. Under the chin it can be firm and visibly swollen for up to a week. Plan your first session well away from any event.",
    },
    {
      title: "when will I see the result?",
      body: "From about six weeks after the first session, building with each one. Most people need two to four sessions.",
    },
    {
      title: "is the result permanent?",
      body: "The treated fat cells are removed for good, but the remaining ones can still enlarge. Keeping your weight stable keeps the result.",
    },
    {
      title: "does it hurt?",
      body: "The injections sting for a few minutes and the area aches and itches for a day or two afterwards. Numbing makes the session itself manageable.",
    },
    {
      title: "what should I avoid afterwards?",
      body: "No exercise, alcohol, saunas or massage of the area for 48 hours. Sleep slightly propped up if the chin was treated.",
    },
    {
      title: "is it right for everyone?",
      body: "No. We do not treat during pregnancy or breastfeeding, with an active infection in the area, or where loose skin rather than fat is the real cause. Tell us about blood thinners, liver or kidney conditions and any swallowing problems.",
    },
  ],
  pairings: ["non-surgical-facelift", "dermal-fillers"],
  reviews: [],
});
