import { createServicePage } from "./create-service-page";

/** Page content for Dermal Fillers (/services/dermal-fillers). */
export const DERMAL_FILLERS_PAGE = createServicePage("dermal-fillers", {
  tagline: "Quiet VOLUME and clean DEFINITION, never overdone.",
  specs: [
    { label: "Appointment length", value: "30 or 45 minutes" },
    { label: "Product", value: "Hyaluronic acid, reversible" },
    { label: "Focus", value: "Lips, cheeks, chin, jawline, nose-to-mouth lines" },
    { label: "Results", value: "Visible immediately, settled in two weeks" },
  ],
  feelings: ["balanced", "refreshed", "confident"],
  steps: [
    {
      title: "Face assessment",
      body: "We look at your face in proportion rather than one feature alone, and agree exactly how much product goes where.",
    },
    {
      title: "Numbing",
      body: "Topical anaesthetic is applied and left to work. The fillers we use also contain lidocaine.",
    },
    {
      title: "Placement",
      body: "Small amounts are placed with a fine needle or a cannula, checked against the other side as we go.",
    },
    {
      title: "Review",
      body: "You see the result in the mirror before you leave, and we book a review at two weeks to check how it has settled.",
    },
  ],
  details: [
    {
      title: "will it look obvious?",
      body: "Not the way we work. We treat in small amounts and build over appointments rather than filling in one sitting. If you ask for more than we think suits your face, we will say so.",
    },
    {
      title: "how long does it last?",
      body: "Usually six to twelve months, depending on the area, the product and your metabolism. Lips tend to soften soonest.",
    },
    {
      title: "does it hurt?",
      body: "There is a pinch and some pressure. Numbing cream and lidocaine in the product keep most people comfortable throughout.",
    },
    {
      title: "what is the downtime?",
      body: "Expect swelling and the chance of bruising for a few days, most noticeably in the lips. Plan around anything important for two weeks.",
    },
    {
      title: "can it be reversed?",
      body: "Yes. Hyaluronic acid filler can be dissolved with hyaluronidase, which is also our safeguard if a complication ever occurs.",
    },
    {
      title: "is it right for everyone?",
      body: "No. We do not treat during pregnancy or breastfeeding, during an active skin infection in the area, or where there is a history of anaphylaxis to the product. Tell us about autoimmune conditions, blood thinners and any previous filler, including permanent filler.",
    },
  ],
  pairings: ["non-surgical-facelift", "hydrafacial"],
  reviews: [],
});
