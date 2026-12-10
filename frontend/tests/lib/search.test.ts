import { describe, expect, it } from "vitest";

import { searchServices } from "@/lib/search";
import type { Service } from "@/types/service";

const service = (name: string, description: string, category: Service["category"]): Service => ({
  code: "T—00",
  name,
  description,
  category,
  href: `/services/${name.toLowerCase().replace(/\s+/g, "-")}`,
  imageSrc: "/images/x.webp",
  durations: [60],
});

const SERVICES = [
  service("HydraFacial", "Cleansing and hydration for congested skin.", "face"),
  service("Dermal Fillers", "Volume for the lips, cheeks and jawline.", "face"),
  service("Fat Dissolving", "Injectable lipolysis, often paired with filler.", "body"),
  service("Laser Hair Regrowth", "Scalp therapy for thinning hair.", "hair"),
];

const names = (query: string) => searchServices(SERVICES, query).map(({ name }) => name);

describe("searchServices", () => {
  it("returns every service for an empty or blank query", () => {
    expect(names("")).toHaveLength(SERVICES.length);
    expect(names("   ")).toHaveLength(SERVICES.length);
  });

  it("matches names regardless of case", () => {
    expect(names("HYDRA")).toEqual(["HydraFacial"]);
  });

  it("matches words in the description", () => {
    expect(names("lipolysis")).toEqual(["Fat Dissolving"]);
  });

  it("matches the category", () => {
    expect(names("hair")).toEqual(["Laser Hair Regrowth"]);
  });

  it("requires every word to match", () => {
    expect(names("lips jawline")).toEqual(["Dermal Fillers"]);
    expect(names("lips scalp")).toEqual([]);
  });

  it("ignores accents and punctuation", () => {
    expect(names("hydrafàcial!")).toEqual(["HydraFacial"]);
  });

  it("matches the search keywords people use (body parts, needs)", () => {
    const withKeywords = [
      { ...SERVICES[0]!, keywords: ["neck", "shoulders"] },
      ...SERVICES.slice(1),
    ];

    expect(searchServices(withKeywords, "neck").map(({ name }) => name)).toEqual(["HydraFacial"]);
  });

  it("lists name matches before description matches", () => {
    // "filler" is in Dermal Fillers' name and only in another treatment's description.
    expect(names("filler")[0]).toBe("Dermal Fillers");
  });
});
