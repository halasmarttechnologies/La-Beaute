import type { FaqGroup } from "@/components/faq";
import { CLINIC } from "@/constants/booking";
import { SITE_NAME } from "@/constants/site";

/** Keep these answers consistent with the Terms (cancellations, gift vouchers). */
export const FAQ_CONTENT: {
  heading: string;
  intro: readonly string[];
  groups: readonly FaqGroup[];
} = {
  heading: "frequently asked questions",
  intro: [
    "Quick answers to the questions we hear most. Can't find what you're looking for? Get in touch and we'll be happy to help.",
  ],
  groups: [
    {
      heading: "Booking",
      items: [
        {
          title: "How do I book an appointment?",
          body: "Choose a treatment, pick a date and time, and add your details on our booking page. WhatsApp then opens with your booking written out: tap send, and our team confirms it there. You can also call or message us on 07894 428853.",
        },
        {
          title: "Is the consultation really free?",
          body: "Yes. The first consultation costs nothing and carries no obligation. You will be assessed, given an honest recommendation and a written cost, and you can take that away and think about it.",
        },
        {
          title: "Where is the clinic?",
          body: `${CLINIC.street}, ${CLINIC.city} ${CLINIC.postcode}. We are in the city centre, a short walk from the Broadway and both stations.`,
        },
        {
          title: "Can I be seen online instead?",
          body: "Initial consultations can be held by video if that is easier. Any treatment itself has to happen at the clinic.",
        },
        {
          title: "How early should I book?",
          body: "As early as you can, especially for evenings and Saturdays. Same-day requests are welcome and we will reply with what is free.",
        },
        {
          title: "Can I book for someone else?",
          body: "Yes. Send us their name and contact number along with your own details, and we will confirm directly with them.",
        },
        {
          title: "What is your cancellation policy?",
          body: "Please give us at least 24 hours' notice to cancel or reschedule. Late cancellations and missed appointments may be charged.",
        },
      ],
    },
    {
      heading: "Treatments",
      items: [
        {
          title: "Which treatment is right for me?",
          body: "That is exactly what the consultation is for. As a guide: HydraFacial for dull or congested skin, dermal fillers for lost volume, our non-surgical facelift for overall ageing, pigmentation treatment for uneven tone, fat dissolving for a double chin, and laser hair regrowth for thinning hair.",
        },
        {
          title: "Will I look like I have had something done?",
          body: "Not the way we work. We treat in small amounts and build across appointments. If you ask for more than we believe suits your face, we will tell you.",
        },
        {
          title: "How much downtime should I expect?",
          body: "HydraFacial has none. Injectable treatments can bruise and swell for a few days. Fat dissolving swells noticeably for up to a week. We will tell you exactly what to expect before you book.",
        },
        {
          title: "How long do results last?",
          body: "Dermal fillers usually last six to twelve months. Anti-wrinkle treatment lasts three to four months. Pigmentation and hair treatments are courses that need maintenance. Your plan sets out the timeline for yours.",
        },
        {
          title: "Can I be treated while pregnant or breastfeeding?",
          body: "We do not carry out injectable treatments during pregnancy or breastfeeding. Some facials can be adapted; please tell us when you book so we can advise you.",
        },
        {
          title: "What if I have a medical condition or take medication?",
          body: "Tell us at the consultation. Blood thinners, autoimmune conditions, thyroid problems, roaccutane and some other medications change what is safe and what will work. For a few conditions we will ask you to speak to your GP first.",
        },
      ],
    },
    {
      heading: "Pricing",
      items: [
        {
          title: "What does treatment cost?",
          body: "Prices depend on the treatment and how long the appointment takes. You see the price on the booking page before you send anything, and the full cost of a plan is written down at your consultation.",
        },
        {
          title: "Do you offer packages?",
          body: "Yes. Courses such as pigmentation and hair regrowth are priced as a package, which works out lower than paying per session. Ask us at your consultation.",
        },
        {
          title: "Is there anything to pay on the day I book?",
          body: "No deposit is taken through the website. Payment is made at the clinic.",
        },
      ],
    },
    {
      heading: "Gift vouchers",
      items: [
        {
          title: "How do gift vouchers work?",
          body: `${SITE_NAME} gift vouchers can be used towards any treatment on our menu. They are valid for the period shown on the voucher and cannot be exchanged for cash. The recipient still has a consultation before anything is carried out.`,
        },
      ],
    },
  ],
};
