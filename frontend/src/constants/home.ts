import type { BrandStoryProps } from "@/components/brand-story";
import type { EditorialProps } from "@/components/editorial";
import type { FeatureBannerProps } from "@/components/feature-banner";
import type { HeroProps } from "@/components/hero";
import { SOCIAL_LINKS } from "@/constants/booking";
import { PHOTOS } from "@/constants/photos";
import { SITE_NAME } from "@/constants/site";
import { VIDEOS } from "@/constants/videos";

/** Approved brand copy. */
export const HOME_HERO: HeroProps = {
  eyebrow: "Aesthetic skin clinic in Bradford",
  heading: "Professional Aesthetic Skin Clinic in Bradford",
  action: { label: "Explore the treatments", href: "/services" },
  video: VIDEOS.hero,
};

export const HOME_FEATURE_BANNER: FeatureBannerProps = {
  heading: "advanced skin care you can trust",
  body: "Non-surgical treatments for skin, body and hair: anti-wrinkle, dermal fillers, pigmentation correction and hair restoration. Honest advice, safe procedures and results that reflect you, every step guided by experience and care.",
  action: { label: "Book a consultation", href: "/book" },
  imageSrc: PHOTOS.skinAssessment.src,
};

/** Photographs come from the shared library in `constants/photos.ts`. */
export const HOME_EDITORIAL: EditorialProps = {
  carousel: {
    heading: "Other treatments",
    imageSrc: PHOTOS.treatmentRoom.src,
    slides: [
      {
        name: "Skin Pigmentation",
        description: "A graded course for melasma, sun damage and post-acne marks",
        imageSrc: PHOTOS.skinPigmentation.src,
        action: { label: "View treatment", href: "/services/skin-pigmentation" },
      },
      {
        name: "Non-Surgical Facelift",
        description: "Anti-wrinkle work, skin boosters and collagen stimulation in one plan",
        imageSrc: PHOTOS.nonSurgicalFacelift.src,
        action: { label: "View treatment", href: "/services/non-surgical-facelift" },
      },
      {
        name: "Fat Dissolving",
        description: "Injectable lipolysis for small, stubborn pockets such as a double chin",
        imageSrc: PHOTOS.fatDissolving.src,
        action: { label: "View treatment", href: "/services/fat-dissolving" },
      },
    ],
  },
  stories: [
    {
      heading: "tailored treatments for skin and hair that work",
      body: "Whether you want to soften fine lines, restore volume to the lips, treat uneven pigment or regrow thinning hair, every plan is built around your face, your skin and the result you actually want. Natural-looking, and never more than you need.",
      imageSrc: PHOTOS.consultation.src,
      action: { label: "Choose your treatment", href: "/services" },
    },
    {
      heading: "a consultation before any treatment",
      body: "Nothing is treated on the day you ask for it without being assessed first. Your clinician examines the area, explains the options and gives you a written, costed plan, including the option of doing nothing at all.",
      imageSrc: PHOTOS.afterGlow.src,
      action: { label: "Book your consultation", href: "/book" },
    },
  ],
};

/** Gallery photographs come from the shared library in `constants/photos.ts`. */
export const HOME_BRAND_STORY: BrandStoryProps = {
  gallery: {
    heading: `you + ${SITE_NAME}`,
    action: { label: "Find us on social", href: SOCIAL_LINKS[0].href },
    // Videos and photos alternate, opening and closing on a video.
    items: [
      {
        type: "video",
        video: VIDEOS.galleryFacialCouch,
        alt: "A practitioner cleansing a client's face at the treatment couch",
      },
      {
        type: "image",
        src: PHOTOS.facial.src,
        alt: PHOTOS.facial.alt,
      },
      {
        type: "video",
        video: VIDEOS.galleryHandsOnFace,
        alt: "Gloved hands working along a client's cheek and jaw",
      },
      {
        type: "image",
        src: PHOTOS.scalpAnalysis.src,
        alt: PHOTOS.scalpAnalysis.alt,
      },
      {
        type: "video",
        video: VIDEOS.galleryDeviceFacial,
        alt: "A clinician guiding a handheld device across a client's skin",
      },
      {
        type: "image",
        src: PHOTOS.plasmaTreatment.src,
        alt: PHOTOS.plasmaTreatment.alt,
      },
      {
        type: "video",
        video: VIDEOS.galleryFacialCouch,
        alt: "A practitioner cleansing a client's face at the treatment couch",
      },
      {
        type: "image",
        src: PHOTOS.scalpTreatment.src,
        alt: PHOTOS.scalpTreatment.alt,
      },
      {
        type: "video",
        video: VIDEOS.galleryHandsOnFace,
        alt: "Gloved hands working along a client's cheek and jaw",
      },
      {
        type: "image",
        src: PHOTOS.skinCheck.src,
        alt: PHOTOS.skinCheck.alt,
      },
      {
        type: "video",
        video: VIDEOS.galleryDeviceFacial,
        alt: "A clinician guiding a handheld device across a client's skin",
      },
    ],
  },
  values: {
    heading: `Why choose ${SITE_NAME}`,
    statement:
      "Clients choose La Beauté because they get more than a treatment. They get a plan that works, and an honest answer about whether they need it at all.",
    action: { label: `About ${SITE_NAME}`, href: "/about" },
    items: [
      {
        title: "expertise",
        body: "Trained professionals delivering safe, advanced aesthetic treatments, with the clinical understanding to know when not to treat.",
      },
      {
        title: "personalisation",
        body: "Every treatment is tailored to enhance your own features. We work in proportion to your face, not to a trend.",
      },
      {
        title: "innovation",
        body: "Current techniques and carefully selected products with proven dermatological evidence behind them.",
      },
      {
        title: "care",
        body: "Your comfort and confidence sit at the heart of every appointment, from the first consultation to the review.",
      },
      {
        title: "no pressure, ever",
        body: "We listen carefully and never push unnecessary procedures. If something will not help you, we will tell you.",
      },
    ],
    imageSrc: PHOTOS.hydrafacial.src,
  },
  milestone: {
    heading: "ready to feel confident in your skin again?",
    action: { label: "Book your free consultation", href: "/book" },
    imageSrc: PHOTOS.dermalFillers.src,
  },
};
