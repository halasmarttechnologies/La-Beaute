import type { AboutProps } from "@/components/about";
import { PHOTOS } from "@/constants/photos";
import { FEATURED_SERVICES, SERVICES } from "@/constants/services";
import { SITE_NAME } from "@/constants/site";

/** Approved brand copy; photographs come from the shared library in `constants/photos.ts`. */
export const ABOUT_CONTENT: AboutProps = {
  hero: {
    heading: "Where expertise meets natural skin health.",
    action: { label: "Book on WhatsApp", href: "/book" },
    imageSrc: PHOTOS.facial.src,
  },
  founderNote: {
    heading: "Our practice",
    quote: `${SITE_NAME} is a modern skin and hair clinic in Bradford, founded by Dr Aqib with a simple aim: honest, effective, results-driven aesthetic care. The idea came from seeing how hard it is to find treatment that is genuinely reliable and suited to the individual. Every concern is assessed carefully, and each plan is designed with precision rather than trends or quick fixes. Our goal is not only to improve how you look, but to leave your skin and hair healthier than we found them.`,
    signOff: `The ${SITE_NAME} team`,
  },
  offering: {
    heading: "what we offer",
    body: "Six treatments across face, body and hair, each with a clear purpose.",
    action: { label: "The menu", href: "/services" },
    // Every treatment on the menu, so names and links stay in sync.
    links: SERVICES.map(({ name, href }) => ({ label: name, href })),
    imageSrc: PHOTOS.skinCheck.src,
  },
  services: FEATURED_SERVICES,
  statement: {
    heading: "A clinic built on EXPERIENCE, TRUST and real RESULTS.",
    imageSrc: PHOTOS.plasmaTreatment.src,
  },
  philosophy: {
    heading: "how we work",
    body: "Good aesthetic treatment is mostly judgement: knowing what will help, what will not, and when to do less.",
    items: [
      {
        title: "we assess before we treat",
        body: "Every visit starts with a consultation. We examine the area, ask about your medical history and tell you honestly what is achievable, including when the answer is nothing at all.",
      },
      {
        title: "we plan, then we price",
        body: "You leave the consultation with a written plan and the cost in front of you. There are no decisions made under pressure and nothing added on the day.",
      },
      {
        title: "we build slowly",
        body: "Results are staged across appointments rather than forced into one. It costs you less in the long run and it is why our work does not announce itself.",
      },
      {
        title: "we follow up",
        body: "Every treatment includes a review appointment. We photograph the same areas each time, because real change is easier to measure than to remember.",
      },
    ],
    imageSrc: PHOTOS.treatmentRoom.src,
  },
  techniques: {
    heading: "how your visit works",
    body: "Clinical care should feel straightforward.",
    techniques: [
      {
        name: "Consult",
        description:
          "A free, unhurried consultation: your concerns, your history, an examination and a written, costed plan.",
        imageSrc: PHOTOS.consultation.src,
      },
      {
        name: "Treat",
        description:
          "Your treatment in a clean, private clinic room on North Parade, with numbing where it helps and time taken to keep you comfortable.",
        imageSrc: PHOTOS.dermalFillers.src,
      },
      {
        name: "Review",
        description:
          "Written aftercare before you leave, and a review appointment so we can see how the result has settled.",
        imageSrc: PHOTOS.skinAssessment.src,
      },
    ],
  },
  promise: {
    heading: "Our promise",
    claims: [
      "free consultation",
      "trained clinicians",
      "written, costed plans",
      "no unnecessary procedures",
      "aftercare and review included",
    ],
    action: { label: "Book on WhatsApp", href: "/book" },
    imageSrc: PHOTOS.scalpTreatment.src,
  },
};
