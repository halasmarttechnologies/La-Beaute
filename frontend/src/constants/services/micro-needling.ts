import { createServicePage } from "./create-service-page";

/** Page content for Micro-Needling (/services/micro-needling). */
export const MICRO_NEEDLING_PAGE = createServicePage("micro-needling", {
  tagline: "Rebuild COLLAGEN, one channel at a time.",
  specs: [
    { label: "Appointment length", value: "45 or 60 minutes" },
    { label: "Comfort", value: "Numbing cream for 30 minutes first" },
    { label: "Focus", value: "Face, neck and scalp" },
    { label: "Best for", value: "Acne scarring, open pores and fine lines" },
  ],
  feelings: ["smoother", "firmer", "clearer"],
  steps: [
    {
      title: "Assess and numb",
      body: "We check the skin is settled, then leave numbing cream on for about 30 minutes. Needle depth is set by area and by what we are treating.",
    },
    {
      title: "Pass the pen across the skin",
      body: "Fine needles create thousands of micro-channels. It feels scratchy and warm rather than sharp. The skin goes pink as we work, which is the point.",
    },
    {
      title: "Drive in what the skin needs",
      body: "The open channels take serums far better than intact skin. Hyaluronic acid, peptides or your own platelet-rich plasma, depending on the plan.",
    },
    {
      title: "Let the collagen build",
      body: "The visible redness goes in a day or two, but the remodelling runs for weeks. Results build between sessions rather than appearing at the end of one.",
    },
  ],
  details: [
    {
      title: "how many sessions will I need?",
      body: "Three to six, four to six weeks apart, is usual. Acne scarring is at the upper end of that; general texture and glow often needs fewer.",
    },
    {
      title: "what is the downtime?",
      body: "Looks like mild sunburn for 24 to 48 hours, then light flaking for a few days. Most people go back to work the next day with nothing on but SPF.",
    },
    {
      title: "does it help acne scars?",
      body: "Yes, particularly rolling and boxcar scars. Ice-pick scars respond less and may need something else. We will be straight with you about which type you have.",
    },
    {
      title: "what is PRP micro-needling?",
      body: "We take a small blood sample, spin out your own platelet-rich plasma and work it into the channels. It adds growth factors to the healing and is often used on the scalp for hair.",
    },
    {
      title: "is it safe for darker skin?",
      body: "Yes. Micro-needling does not rely on heat or light, which is why it is one of the safer resurfacing options for deeper skin tones.",
    },
    {
      title: "when should I not have it?",
      body: "With active acne or infection in the area, an open cold sore, eczema in flare, if you are pregnant, or within six months of oral isotretinoin. Tell us and we will time it safely.",
    },
  ],
  pairings: ["hydrafacial", "stretch-mark-treatment"],
  // No reviews yet. Add real, verified client reviews here as they come in
  // ({ author, rating, date, title, body }); the page invites visitors to leave
  // one while this list is empty. Never add invented reviews: publishing them as
  // genuine is illegal in many places.
  reviews: [],
});
