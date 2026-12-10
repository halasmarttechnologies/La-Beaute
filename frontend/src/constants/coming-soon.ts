import type { ComingSoonProps } from "@/components/coming-soon";
import { CLINIC, WHATSAPP } from "@/constants/booking";
import { SERVICES } from "@/constants/services";

/**
 * The "Under Development" page shown to customers while the site is being finished (see
 * `src/proxy.ts`). Update the launch date and the offer here.
 */
/** Text under the preview image when the link is shared while coming-soon mode is on. */
export const COMING_SOON_SHARE_DESCRIPTION =
  "Our new website is almost ready. New client offer: 60 minute treatment £145 (usually £180). Book on WhatsApp.";

export const COMING_SOON: ComingSoonProps = {
  heading: "Under Development",
  intro: "Our new website is almost ready. Until then, book your consultation on WhatsApp.",
  // Countdown target: 20:00 UK time.
  launchAt: "2026-12-18T20:00:00Z",
  brand: {
    tagline: "Aesthetic Skin Clinic",
    description:
      "Advanced skin, body and hair treatments in the centre of Bradford. Honest advice, safe procedures and results that reflect you.",
  },
  offer: {
    heading: "New client offer · First visit only",
    headline: ["60 min treatment", "£145"],
    note: "Usually £180. Save up to 21% on your first visit.",
    // Three tiers: the grid above is three columns wide.
    prices: [
      { minutes: 45, price: 115, was: 145 },
      { minutes: 60, price: 145, was: 180 },
      { minutes: 90, price: 200, was: 250 },
    ],
    footnote: "Prices in GBP · consultation always free",
  },
  treatments: {
    heading: "Treatments",
    items: SERVICES.map(({ name, description }) => ({ name, description })),
  },
  contact: {
    whatsapp: {
      label: "Book on WhatsApp",
      number: WHATSAPP.display,
      href: `https://wa.me/${WHATSAPP.number}`,
    },
    online: { label: "Online", value: "la-beaute.co.uk" },
    hoursLabel: "Hours",
    hours: ["Monday to Saturday, 9am", "Last appointment 7pm"],
    validity: "Offer valid until 31 January 2027",
    partner: { label: "Find us at", name: `${CLINIC.street}, ${CLINIC.city}` },
  },
};
