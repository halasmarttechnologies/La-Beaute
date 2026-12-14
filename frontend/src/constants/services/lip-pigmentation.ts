import { createServicePage } from "./create-service-page";

/** Page content for Lip Pigmentation (/services/lip-pigmentation). */
export const LIP_PIGMENTATION_PAGE = createServicePage("lip-pigmentation", {
  tagline: "Even, natural LIP COLOUR without the daily lipstick.",
  specs: [
    { label: "Appointment length", value: "90 minutes" },
    { label: "Comfort", value: "Numbing cream throughout" },
    { label: "Focus", value: "Lip tone, shape and definition" },
    { label: "Best for", value: "Dark, uneven or faded lip colour" },
  ],
  feelings: ["even", "defined", "natural"],
  steps: [
    {
      title: "Patch test and shade match",
      body: "We test the pigment on your skin at least 48 hours beforehand, then choose a shade with you in daylight. It should look like your lips on a good day, not like lipstick.",
    },
    {
      title: "Map the shape",
      body: "The outline is drawn on and checked in a mirror before anything else happens. Nothing starts until you are happy with it.",
    },
    {
      title: "Numb, then work in layers",
      body: "Numbing cream goes on first. Pigment is built up in thin passes rather than one heavy one, so the colour stays soft and the healing is easier.",
    },
    {
      title: "Heal, then refine",
      body: "Lips look darker and feel tight for a few days, then lighten as they heal. A top-up at six to eight weeks evens out anything the healing took away.",
    },
  ],
  details: [
    {
      title: "will it look like lipstick?",
      body: "No, if it is done properly. We work a shade or two warmer than your natural lip and stop short. The aim is lips that look healthy bare, not made up.",
    },
    {
      title: "how long does it last?",
      body: "Between 18 months and three years, depending on your skin, sun exposure and how fast you exfoliate. It fades gradually rather than disappearing.",
    },
    {
      title: "does it hurt?",
      body: "Lips are sensitive, so expect to feel it, but numbing cream makes it manageable. Most people describe a scratchy, vibrating feeling rather than sharp pain.",
    },
    {
      title: "what does healing look like?",
      body: "Swelling for a day or two, then dryness and light flaking for about a week. Do not pick. The colour looks too strong at first and settles by around day ten.",
    },
    {
      title: "can it correct dark lips?",
      body: "Often, yes. Pigmented or smoker's lips can be neutralised and evened out, but it usually takes two sessions and the result is an improvement rather than a complete change.",
    },
    {
      title: "when should I not have this?",
      body: "If you are pregnant or breastfeeding, prone to cold sores without antiviral cover, on blood thinners, or have had lip filler in the last two weeks. Tell us and we will time it properly.",
    },
  ],
  pairings: ["dermal-fillers", "skin-pigmentation"],
  // No reviews yet. Add real, verified client reviews here as they come in
  // ({ author, rating, date, title, body }); the page invites visitors to leave
  // one while this list is empty. Never add invented reviews: publishing them as
  // genuine is illegal in many places.
  reviews: [],
});
