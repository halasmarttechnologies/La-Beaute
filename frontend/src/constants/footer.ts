import type { FooterContent } from "@/components/footer";
import { CLINIC, SOCIAL_LINKS } from "@/constants/booking";
import { SITE_NAME } from "@/constants/site";

/**
 * Footer content. The year is fixed (rather than computed) so the footer stays statically
 * prerendered; update it each January.
 */
export const FOOTER_CONTENT: FooterContent = {
  newsletter: {
    intro: `Join the ${SITE_NAME} list.`,
    description:
      "Skin and hair notes from the clinic, seasonal advice and first word on new treatments, straight to your inbox.",
  },
  linkGroups: [
    {
      title: "Navigate",
      items: [
        { label: "Services", href: "/services" },
        { label: "About us", href: "/about" },
        { label: "Gift vouchers", href: "/contact" },
        { label: "Blog", href: "/blogs" },
        { label: "Book a consultation", href: "/book" },
      ],
    },
    {
      title: "Social",
      items: SOCIAL_LINKS.map(({ label, href }) => ({ label, href })),
    },
    {
      title: "Official",
      items: [
        { label: "Privacy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
        { label: "Accessibility", href: "/accessibility" },
        { label: "FAQ", href: "/faq" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Visit us",
      items: [
        `${CLINIC.street}, ${CLINIC.city} ${CLINIC.postcode}`,
        `${CLINIC.phone} · ${CLINIC.email}`,
        { label: "Get in touch", href: "/contact" },
      ],
    },
  ],
  copyright: `© 2026 ${SITE_NAME} Aesthetics. All rights reserved.`,
};
