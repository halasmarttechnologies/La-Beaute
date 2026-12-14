import type { FooterContent } from "@/components/footer";
import { CLINIC, SOCIAL_LINKS } from "@/constants/booking";
import { SITE_NAME } from "@/constants/site";

/**
 * Footer content, following the clinic's own footer: who they are, where to find them, and the
 * same four social accounts. The year is fixed (rather than computed) so the footer stays
 * statically prerendered; update it each January.
 */
export const FOOTER_CONTENT: FooterContent = {
  newsletter: {
    intro: `${CLINIC.name} offers a wide range of treatments at competitive prices, delivered with comprehensive and personalised care. We believe in enhancing the natural beauty within every individual through safe, effective and thoughtful aesthetic solutions.`,
    description:
      "Skin and hair notes from the clinic, seasonal advice and first word on new treatments, straight to your inbox.",
  },
  linkGroups: [
    {
      title: "Links",
      items: [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Services", href: "/services" },
        { label: "Blog", href: "/blogs" },
        { label: "Book", href: "/book" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Social",
      items: SOCIAL_LINKS.map(({ label, href }) => ({ label, href })),
    },
    {
      title: "Contact",
      items: [
        { label: `${CLINIC.street}, ${CLINIC.postcode}`, href: CLINIC.mapUrl },
        { label: CLINIC.phone, href: `tel:+44${CLINIC.phone.replace(/\D/g, "").slice(1)}` },
        { label: CLINIC.email, href: `mailto:${CLINIC.email}` },
      ],
    },
    {
      title: "Official",
      items: [
        { label: "Privacy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
        { label: "Accessibility", href: "/accessibility" },
        { label: "FAQ", href: "/faq" },
      ],
    },
  ],
  copyright: `© 2026 ${SITE_NAME} Aesthetics. All rights reserved.`,
};
