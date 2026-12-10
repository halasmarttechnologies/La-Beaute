import { existsSync } from "node:fs";
import { join } from "node:path";

import { screen, within } from "@testing-library/react";
import type { Metadata } from "next";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";

import DermalFillersPage, {
  metadata as dermalFillers,
} from "@/app/(site)/services/dermal-fillers/page";
import FatDissolvingPage, {
  metadata as fatDissolving,
} from "@/app/(site)/services/fat-dissolving/page";
import HydrafacialPage, { metadata as hydrafacial } from "@/app/(site)/services/hydrafacial/page";
import LaserHairRegrowthPage, {
  metadata as laserHairRegrowth,
} from "@/app/(site)/services/laser-hair-regrowth/page";
import NonSurgicalFaceliftPage, {
  metadata as nonSurgicalFacelift,
} from "@/app/(site)/services/non-surgical-facelift/page";
import SkinPigmentationPage, {
  metadata as skinPigmentation,
} from "@/app/(site)/services/skin-pigmentation/page";
import { FEATURED_SERVICES, SERVICES } from "@/constants/services";
import { SERVICE_SEO } from "@/constants/seo";
import { createServicePage } from "@/constants/services/create-service-page";

import { renderPage } from "./render-page";

const PAGES: [string, () => ReactElement, Metadata][] = [
  ["HydraFacial", () => <HydrafacialPage />, hydrafacial],
  ["Dermal Fillers", () => <DermalFillersPage />, dermalFillers],
  ["Non-Surgical Facelift", () => <NonSurgicalFaceliftPage />, nonSurgicalFacelift],
  ["Skin Pigmentation", () => <SkinPigmentationPage />, skinPigmentation],
  ["Fat Dissolving", () => <FatDissolvingPage />, fatDissolving],
  ["Laser Hair Regrowth", () => <LaserHairRegrowthPage />, laserHairRegrowth],
];

describe.each(PAGES)("%s page", (name, page, metadata) => {
  it("renders the service name as the page heading inside main", () => {
    renderPage(page());

    expect(screen.getByRole("main")).toContainElement(
      screen.getByRole("heading", { level: 1, name }),
    );
  });

  it("takes its search title from SERVICE_SEO", () => {
    const slug = SERVICES.find((service) => service.name === name)!
      .href.split("/")
      .at(-1);
    expect(metadata.title).toBe(SERVICE_SEO[slug as keyof typeof SERVICE_SEO].title);
    expect(metadata.description).toEqual(expect.any(String));
  });
});

describe("service links", () => {
  // Tests run from the frontend workspace root.
  const pageExists = (href: string) =>
    existsSync(join(process.cwd(), "src", "app", "(site)", href, "page.tsx"));

  it("gives every service on the menu its own page folder", () => {
    SERVICES.forEach(({ href }) => expect(pageExists(href), href).toBe(true));
  });

  it("points every home-page service card at an existing page", () => {
    FEATURED_SERVICES.forEach(({ href }) => expect(pageExists(href), href).toBe(true));
  });
});

describe("reviews", () => {
  it.each(PAGES)("publishes no invented reviews on %s, only real ones", (_name, page) => {
    renderPage(page());

    const reviews = screen.getByRole("region", { name: "reviews" });
    expect(within(reviews).queryAllByRole("article")).toHaveLength(0);
    expect(
      within(reviews).getByRole("link", { name: /share your experience/i }),
    ).toBeInTheDocument();
  });
});

describe("createServicePage", () => {
  const own = {
    tagline: "Tagline",
    specs: [],
    feelings: ["a", "b", "c"],
    details: [],
    pairings: [],
  } as const;

  it.each(SERVICES.map(({ href }) => href.replace("/services/", "")))(
    "never repeats the %s hero photo in the rows below",
    (slug) => {
      const page = createServicePage(slug, own);

      expect(Object.values(page.images)).not.toContain(page.service.imageSrc);
    },
  );

  it("fails loudly for a slug that is not on the menu", () => {
    expect(() => createServicePage("not-a-service", own)).toThrow(/not-a-service/);
  });

  it("fails loudly for a pairing that is not on the menu", () => {
    expect(() => createServicePage("hydrafacial", { ...own, pairings: ["nope"] })).toThrow(/nope/);
  });
});
