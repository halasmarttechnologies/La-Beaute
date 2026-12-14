import { createServicePage } from "./create-service-page";

/** Page content for Under-Eye Treatment (/services/under-eye-treatment). */
export const UNDER_EYE_TREATMENT_PAGE = createServicePage("under-eye-treatment", {
  tagline: "BRIGHTER under-eyes, without looking like you've had anything done.",
  specs: [
    { label: "Appointment length", value: "30 or 45 minutes" },
    { label: "Comfort", value: "Numbing cream and very fine needles" },
    { label: "Focus", value: "Dark circles, hollows and fine lines" },
    { label: "Best for", value: "Tired eyes that creams have not fixed" },
  ],
  feelings: ["brighter", "rested", "smoother"],
  steps: [
    {
      title: "Work out the cause",
      body: "Dark circles are not one thing. Shadow from a hollow, pigment in the skin and visible vessels all look similar and need different answers. We look in good light and tell you which you have.",
    },
    {
      title: "Choose the lightest option that works",
      body: "Sometimes that is a skin booster or polynucleotide course. Sometimes it is a small amount of filler in the tear trough. Sometimes it is neither, and we say so.",
    },
    {
      title: "Treat slowly",
      body: "The under-eye is thin and unforgiving, so we under-fill deliberately and review rather than chase the result in one sitting.",
    },
    {
      title: "Review at four weeks",
      body: "Swelling settles over two to three weeks. We see you again before deciding whether anything more is needed.",
    },
  ],
  details: [
    {
      title: "will filler fix my dark circles?",
      body: "Only if the darkness is shadow cast by a hollow. If the colour comes from pigment or from thin skin showing the vessels beneath, filler can make it look worse, and we will not use it.",
    },
    {
      title: "how long do results last?",
      body: "Tear trough filler usually lasts nine to eighteen months. Skin boosters are a course of three, repeated every six to nine months.",
    },
    {
      title: "will I bruise?",
      body: "Possibly. The area bruises more easily than any other part of the face. Leave two weeks before an event, and avoid alcohol, fish oil and ibuprofen for a few days beforehand.",
    },
    {
      title: "is it safe this close to the eye?",
      body: "In trained hands, yes. We use a cannula rather than a needle where it is appropriate, work slowly, and keep dissolving solution on site at all times.",
    },
    {
      title: "what if I have puffiness rather than hollows?",
      body: "Filler is the wrong treatment for true eye bags. We will tell you honestly if what you need is a surgical opinion rather than anything we can offer.",
    },
    {
      title: "what should I do afterwards?",
      body: "Sleep propped up for two nights, skip the gym for 48 hours, and expect it to look slightly over-full for the first week while the swelling goes down.",
    },
  ],
  pairings: ["dermal-fillers", "skin-assessment"],
  // No reviews yet. Add real, verified client reviews here as they come in
  // ({ author, rating, date, title, body }); the page invites visitors to leave
  // one while this list is empty. Never add invented reviews: publishing them as
  // genuine is illegal in many places.
  reviews: [],
});
