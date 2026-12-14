import { createServicePage } from "./create-service-page";

/** Page content for Hair Consultation (/services/hair-consultation). */
export const HAIR_CONSULTATION_PAGE = createServicePage("hair-consultation", {
  tagline: "Find the CAUSE before you treat the hair.",
  specs: [
    { label: "Appointment length", value: "30 minutes" },
    { label: "Comfort", value: "Nothing invasive, nothing applied" },
    { label: "Focus", value: "Scalp health, density, hairline and shedding" },
    { label: "Best for", value: "Thinning, shedding or a receding hairline" },
  ],
  feelings: ["informed", "clear", "unhurried"],
  steps: [
    {
      title: "Talk through the history",
      body: "When it started, how fast, what else changed. Illness, stress, pregnancy, medication and diet all show up in hair months after the event, so the timeline matters.",
    },
    {
      title: "Look at the scalp under magnification",
      body: "A scalp camera shows follicle density, miniaturisation, inflammation and the condition of the skin itself. Much of what causes thinning is invisible from a foot away.",
    },
    {
      title: "Name the likely cause",
      body: "Pattern hair loss, telogen effluvium, traction, a scalp condition, or something that needs blood tests through your GP. Different causes, different answers.",
    },
    {
      title: "Set out the options honestly",
      body: "What is worth doing, what it costs, how long before you would know, and what will not help. Including doing nothing for now.",
    },
  ],
  details: [
    {
      title: "is the consultation free?",
      body: "A short chat before booking a treatment is free. The full consultation with scalp imaging is a charged appointment, and it is the part that actually tells you what is going on.",
    },
    {
      title: "how should I come?",
      body: "With clean, dry hair and no product, oil or dry shampoo. Do not wash it the same morning if you can help it; we want to see the scalp as it normally is.",
    },
    {
      title: "can you tell me if it will grow back?",
      body: "Sometimes. Shedding from a one-off trigger usually recovers. Pattern loss can be slowed and partly reversed early on, but a follicle that has closed is not coming back, and we will say so.",
    },
    {
      title: "will you send me for blood tests?",
      body: "If the pattern suggests iron, thyroid, vitamin D or hormones are involved, we will ask you to see your GP. Treating the scalp while the cause is internal does not work.",
    },
    {
      title: "do you treat men and women?",
      body: "Both. Pattern loss presents differently in each and the plan differs accordingly.",
    },
    {
      title: "can I start treatment the same day?",
      body: "Often yes, if the cause is clear and you want to. There is no pressure to decide in the room.",
    },
  ],
  pairings: ["laser-hair-regrowth", "micro-needling"],
  // No reviews yet. Add real, verified client reviews here as they come in
  // ({ author, rating, date, title, body }); the page invites visitors to leave
  // one while this list is empty. Never add invented reviews: publishing them as
  // genuine is illegal in many places.
  reviews: [],
});
