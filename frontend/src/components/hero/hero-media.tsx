import { AutoplayVideo } from "@/components/autoplay-video";

import type { HeroMediaProps } from "./hero.types";

/**
 * Background layer: a decorative video (or a neutral placeholder) between two scrims that keep
 * the white text legible — the top one carries the navbar, the bottom one the headline. The
 * clinic's film is bright, so both are needed; they are invisible over darker footage.
 * The video's pause button sits in the bottom-right corner.
 */
export function HeroMedia({ video }: HeroMediaProps) {
  return (
    <>
      {video ? (
        <AutoplayVideo
          video={video}
          sizes="100vw"
          eager
          className="absolute inset-0 -z-10 size-full object-cover"
          controlClassName="absolute right-5 bottom-6 sm:right-[30px] sm:bottom-[30px]"
        />
      ) : (
        <div
          data-hero-placeholder
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-brand-black/55"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-1/3 bg-linear-to-b from-brand-black/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-brand-black/60 to-transparent"
      />
    </>
  );
}
