import type { VideoAsset } from "@/types/video";

/**
 * Every background video on the site, in one place. NOTE: the gallery clips are still the
 * previous brand's massage footage, kept so the layout keeps its proportions; replace them
 * with La Beauté's own. The hero is licensed stock footage (Pexels).
 * Each video lives in its own folder in
 * `public/videos/` with its encoded files and posters; see "Adding or replacing a video" in
 * documentation/architecture/frontend-architecture.md for how to encode them.
 *
 * Files are cached by browsers for 30 days, so a replacement must get a NEW file name.
 */

/** Laptops and desktops. */
const WIDE_SCREEN = "(min-width: 1024px)";
/** The mobile layout held upright: phones, and tablets in portrait. */
const MOBILE_UPRIGHT = "(max-width: 1023px) and (orientation: portrait)";

export const VIDEOS = {
  /**
   * Home page hero: a clinician at the treatment couch, one film cut for the shape of the
   * screen. Stock footage from Pexels (pexels.com/video/woman-giving-a-facial-7581714),
   * free for commercial use under the Pexels licence — confirm with the clinic before
   * launch. It was shot wide in 4K (4096 x 2160), so landscape screens get a 16:9 crop of
   * the whole frame (1920 x 1080, and 1280 x 720 for anything in between, such as a phone
   * on its side) and phones held upright get a 9:16 band from the middle of it
   * (1080 x 1920). All of it is 25 fps and silent. Browsers that ignore `media` take the
   * first file, so the wide one, which suits any landscape screen, is listed first.
   */
  hero: {
    sources: [
      { src: "/videos/hero/hero-wide-1080p-v3.mp4", media: WIDE_SCREEN },
      { src: "/videos/hero/hero-mobile-v3.mp4", media: MOBILE_UPRIGHT },
      { src: "/videos/hero/hero-wide-720p-v3.mp4" },
    ],
    poster: {
      src: "/videos/hero/hero-poster-wide-v3.webp",
      width: 1920,
      height: 1080,
      variants: [
        {
          media: MOBILE_UPRIGHT,
          src: "/videos/hero/hero-poster-mobile-v3.webp",
          width: 1080,
          height: 1920,
        },
      ],
    },
  },
  /*
   * "you + la beauté" gallery: portrait clips drawn at most ~560 px wide, so one 720px-wide
   * file each. Licensed stock footage from Pexels, free for commercial use under the Pexels
   * licence — confirm with the clinic before launch. Encoded at 25 fps and silent; the two
   * wide sources are cropped to a 9:16 band. See `HOME_BRAND_STORY` for their order.
   */
  /** A practitioner cleansing a client's face at the couch. Pexels 31797385. */
  galleryFacialCouch: {
    sources: [{ src: "/videos/gallery/facial-treatment-couch.mp4" }],
    poster: { src: "/videos/gallery/facial-treatment-couch-poster.webp", width: 720, height: 1280 },
  },
  /** Gloved hands working along a client's cheek and jaw. Pexels 7581433. */
  galleryHandsOnFace: {
    sources: [{ src: "/videos/gallery/hands-cradling-face.mp4" }],
    poster: { src: "/videos/gallery/hands-cradling-face-poster.webp", width: 720, height: 1280 },
  },
  /** A clinician guiding a handheld device across the skin. Pexels 4264881. */
  galleryDeviceFacial: {
    sources: [{ src: "/videos/gallery/device-facial.mp4" }],
    poster: { src: "/videos/gallery/device-facial-poster.webp", width: 720, height: 1280 },
  },
} as const satisfies Record<string, VideoAsset>;
