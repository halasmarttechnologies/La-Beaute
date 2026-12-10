import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "@/app/(site)/page";
import { HOME_BRAND_STORY, HOME_EDITORIAL, HOME_FEATURE_BANNER, HOME_HERO } from "@/constants/home";
import { VIDEOS } from "@/constants/videos";
import type { VideoAsset } from "@/types/video";

import { renderPage } from "./render-page";

describe("Home page", () => {
  it("alternates videos and photos in the you + la beauté gallery, opening and closing on a video", () => {
    const { items } = HOME_BRAND_STORY.gallery;

    expect(items.map(({ type }) => type)).toEqual(
      items.map((_item, index) => (index % 2 === 0 ? "video" : "image")),
    );
  });

  it("plays only gallery clips, and never the same one twice in a row", () => {
    // `galleryRobe` and `galleryTable` are deliberately left out: they show the previous
    // brand's name on the robe and towel. Put them back once the clinic's own footage
    // replaces those files.
    const shown = HOME_BRAND_STORY.gallery.items.flatMap((item) =>
      item.type === "video" ? [item.video] : [],
    );
    const galleryVideos: readonly VideoAsset[] = Object.entries(VIDEOS)
      .filter(([name]) => name.startsWith("gallery"))
      .map(([, video]) => video);

    shown.forEach((video) => expect(galleryVideos).toContain(video));
    shown.forEach((video, index) => expect(video).not.toBe(shown[index - 1]));
    expect(new Set(shown).size).toBeGreaterThanOrEqual(3);
  });

  it("renders the hero inside the main landmark", () => {
    renderPage(<Home />);

    expect(screen.getByRole("main")).toContainElement(
      screen.getByRole("heading", { level: 1, name: HOME_HERO.heading }),
    );
  });

  it("renders every home section inside the main landmark", () => {
    renderPage(<Home />);

    const main = screen.getByRole("main");
    const { gallery, values, milestone } = HOME_BRAND_STORY;
    [
      "Featured services",
      HOME_FEATURE_BANNER.heading,
      HOME_EDITORIAL.carousel.heading,
      ...HOME_EDITORIAL.stories.map(({ heading }) => heading),
      gallery.heading,
      values.heading,
      milestone.heading,
    ].forEach((name) => expect(main).toContainElement(screen.getByRole("region", { name })));
  });
});
