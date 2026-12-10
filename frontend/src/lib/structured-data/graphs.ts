import { SITE_ICONS, SOCIAL_PREVIEW } from "@/config/metadata";
import { siteConfig } from "@/config/site";
import { BOOKING_HOURS, CLINIC, OFFER, REGULAR_PRICES, WHATSAPP } from "@/constants/booking";
import { HOME_SEO } from "@/constants/seo";
import { LEGAL_NAME, SITE_NAME } from "@/constants/site";
import type { BlogPost } from "@/components/blog";
import type { FaqGroup } from "@/components/faq";
import { LANGUAGE } from "@/i18n";
import { isOfferActive, quote } from "@/lib/booking";
import type { Service } from "@/types/service";

/**
 * Structured data (schema.org, as JSON-LD): what each page is about, in the form search
 * engines read for rich results. Built from the same constants as the pages, so it can't drift
 * from what visitors see. Validate changes at https://search.google.com/test/rich-results.
 *
 * Pages are pre-built, and Next.js won't read the clock while it builds them, so `now` is
 * `null` by default: prices follow the configured offer, as the pages do before the browser
 * knows the time. When an offer ends (`OFFER.endsAt`), redeploy so this data drops it too.
 */

const CONTEXT = "https://schema.org";
const absolute = (path: string) => new URL(path, siteConfig.url).href;

/** Stable ids, so pages can point at the business instead of repeating it. */
const BUSINESS_ID = absolute("/#business");
const WEBSITE_ID = absolute("/#website");

const AREA_SERVED = { "@type": "City", name: CLINIC.city } as const;
/** The clinic opens Monday to Saturday; Sunday is closed. */
const OPEN_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;

const clock = (minutes: number) =>
  `${String(Math.floor(minutes / 60) % 24).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

/** "£75–250": the cheapest price on offer to the most expensive regular price. */
function priceRange(now: Date | null): string {
  const prices = Object.values(isOfferActive(now) ? OFFER.prices : REGULAR_PRICES);
  return `£${Math.min(...prices)}–${Math.max(...Object.values(REGULAR_PRICES))}`;
}

export interface Crumb {
  readonly name: string;
  readonly path: string;
}

/** The trail from the home page to this page, shown by search engines under the result. */
export function breadcrumbs(trail: readonly Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: absolute(path),
    })),
  };
}

/** A page's own data plus its breadcrumbs, as one JSON-LD document. */
export function pageGraph(trail: readonly Crumb[], ...nodes: readonly object[]) {
  return { "@context": CONTEXT, "@graph": [...nodes, breadcrumbs(trail)] };
}

export const HOME_CRUMB: Crumb = { name: SITE_NAME, path: "/" };

/**
 * The clinic itself, on every page: a health and beauty business at a fixed address in
 * Bradford, with its hours, phone and price range; and the website it publishes.
 */
export function businessGraph(now: Date | null = null) {
  const phone = `+${WHATSAPP.number}`;
  return {
    "@context": CONTEXT,
    "@graph": [
      {
        "@type": "HealthAndBeautyBusiness",
        "@id": BUSINESS_ID,
        name: LEGAL_NAME,
        alternateName: SITE_NAME,
        url: absolute("/"),
        description: HOME_SEO.description,
        logo: absolute(SITE_ICONS.png[1].url),
        image: absolute(SOCIAL_PREVIEW.url),
        telephone: phone,
        email: CLINIC.email,
        priceRange: priceRange(now),
        currenciesAccepted: "GBP",
        address: {
          "@type": "PostalAddress",
          streetAddress: CLINIC.street,
          addressLocality: CLINIC.city,
          postalCode: CLINIC.postcode,
          addressCountry: CLINIC.countryCode,
        },
        hasMap: CLINIC.mapUrl,
        areaServed: AREA_SERVED,
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: OPEN_DAYS,
          opens: clock(BOOKING_HOURS.first),
          // The last appointment starts at 19:00; the clinic closes an hour later.
          closes: clock(BOOKING_HOURS.last + 60),
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "reservations",
          telephone: phone,
          areaServed: CLINIC.countryCode,
          availableLanguage: ["English"],
        },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: absolute("/"),
        name: SITE_NAME,
        inLanguage: LANGUAGE,
        publisher: { "@id": BUSINESS_ID },
      },
    ],
  };
}

/** One treatment: what it is, who provides it, where, and its price for each length. */
export function serviceNode(service: Service, description: string, now: Date | null = null) {
  const url = absolute(service.href);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.name,
    serviceType: "Aesthetic medicine",
    description,
    url,
    image: absolute(service.imageSrc),
    provider: { "@id": BUSINESS_ID },
    areaServed: AREA_SERVED,
    offers: service.durations.flatMap((minutes) => {
      const price = quote(minutes, 1, now);
      return price
        ? [
            {
              "@type": "Offer",
              name: `${service.name}, ${minutes} minutes`,
              price: price.perPerson,
              priceCurrency: "GBP",
              availability: "https://schema.org/InStock",
            },
          ]
        : [];
    }),
  };
}

/** The treatment menu, in menu order. */
export function serviceListNode(services: readonly Service[]) {
  return {
    "@type": "ItemList",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.name,
      url: absolute(service.href),
    })),
  };
}

/** A blog post, published by the clinic. */
export function blogPostingNode(post: BlogPost) {
  const url = absolute(`/blogs/${post.slug}`);
  return {
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    image: absolute(post.imageSrc),
    url,
    mainEntityOfPage: url,
    articleSection: post.category,
    inLanguage: LANGUAGE,
    author: { "@type": "Organization", name: LEGAL_NAME, url: absolute("/") },
    publisher: { "@id": BUSINESS_ID },
  };
}

/** Every question on the FAQ page with its answer. */
export function faqNode(groups: readonly FaqGroup[]) {
  return {
    "@type": "FAQPage",
    mainEntity: groups.flatMap(({ items }) =>
      items.map(({ title, body }) => ({
        "@type": "Question",
        name: title,
        acceptedAnswer: { "@type": "Answer", text: body },
      })),
    ),
  };
}
