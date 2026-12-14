import { createServicePage } from "./create-service-page";

/** Page content for Mole Removal (/services/mole-removal). */
export const MOLE_REMOVAL_PAGE = createServicePage("mole-removal", {
  tagline: "CHECKED first. Removed cleanly.",
  specs: [
    { label: "Appointment length", value: "30 or 45 minutes" },
    { label: "Comfort", value: "Local anaesthetic, so nothing sharp is felt" },
    { label: "Focus", value: "Face, neck and body" },
    { label: "Best for", value: "Benign moles that catch or bother you" },
  ],
  feelings: ["clear", "smooth", "settled"],
  steps: [
    {
      title: "Assessment before anything else",
      body: "Every mole is examined before it is touched. If anything about it looks irregular, we stop and refer you to your GP. We do not remove a mole that should be seen by a dermatologist first.",
    },
    {
      title: "Choose the method",
      body: "Cautery for small raised moles, laser for flat pigmented ones, minor excision for anything larger or deeper. The choice depends on the mole and where it sits, not on preference.",
    },
    {
      title: "Numb and remove",
      body: "Local anaesthetic goes in first. The removal itself usually takes a few minutes. Excision is closed with fine sutures.",
    },
    {
      title: "Heal and review",
      body: "A dressing, written aftercare and a review once it has healed. Most sites close over within seven to fourteen days.",
    },
  ],
  details: [
    {
      title: "will you remove any mole?",
      body: "No. We remove benign moles for cosmetic reasons only. Anything that has changed shape, colour or size, bleeds, itches or looks irregular goes to your GP for assessment first. That is not us being cautious for the sake of it.",
    },
    {
      title: "will there be a scar?",
      body: "There is always a mark. The aim is a flat, pale one that is easier to live with than the mole. Excision leaves a fine line; cautery and laser usually leave a small pink patch that fades over some months.",
    },
    {
      title: "does it hurt?",
      body: "You will feel the anaesthetic going in, and nothing much after that. Afterwards it is sore rather than painful, and paracetamol is usually enough.",
    },
    {
      title: "can it grow back?",
      body: "Occasionally, particularly with shave or cautery methods where a trace of the mole remains below the surface. If it does, we will tell you what the options are.",
    },
    {
      title: "do you send it for testing?",
      body: "If there is any clinical reason to, yes, and we will arrange histology. For a straightforward cosmetic removal of an unremarkable mole it is not routine, and we will discuss it with you beforehand.",
    },
    {
      title: "what is the aftercare?",
      body: "Keep it dry for 48 hours, no picking, no swimming or sauna for two weeks, and sunscreen on the site daily for at least three months or the mark will darken.",
    },
  ],
  pairings: ["skin-tag-removal", "skin-assessment"],
  // No reviews yet. Add real, verified client reviews here as they come in
  // ({ author, rating, date, title, body }); the page invites visitors to leave
  // one while this list is empty. Never add invented reviews: publishing them as
  // genuine is illegal in many places.
  reviews: [],
});
