import { createServicePage } from "./create-service-page";

/** Page content for Skin Tag Removal (/services/skin-tag-removal). */
export const SKIN_TAG_REMOVAL_PAGE = createServicePage("skin-tag-removal", {
  tagline: "Gone in one SHORT appointment.",
  specs: [
    { label: "Appointment length", value: "30 minutes" },
    { label: "Comfort", value: "Numbing cream or local anaesthetic" },
    { label: "Focus", value: "Neck, underarms, eyelids and body folds" },
    { label: "Best for", value: "Tags that catch on clothing or jewellery" },
  ],
  feelings: ["clear", "comfortable", "done"],
  steps: [
    {
      title: "Check what it actually is",
      body: "Skin tags are harmless, but several other things look like them. We confirm what we are treating first, and refer you on if it is anything we are not sure about.",
    },
    {
      title: "Numb the area",
      body: "Numbing cream for small tags, a local anaesthetic for larger ones or anywhere sensitive such as the eyelid.",
    },
    {
      title: "Remove with cautery",
      body: "A fine heated tip removes the tag at its base and seals as it goes, so there is very little bleeding. Several can be done in the same visit.",
    },
    {
      title: "Let the sites crust and fall",
      body: "Small scabs form within a day, then lift on their own over one to two weeks. No stitches and no dressing in most cases.",
    },
  ],
  details: [
    {
      title: "how many can be done at once?",
      body: "Usually quite a few in a 30-minute visit, depending on size and where they are. If there are a lot we will quote per area rather than per tag.",
    },
    {
      title: "does it hurt?",
      body: "Most people feel a brief sting or heat even through the numbing. It is over in seconds per tag.",
    },
    {
      title: "will they come back?",
      body: "A removed tag does not return, but if you are prone to them, new ones can appear elsewhere over time. That is the skin, not the treatment.",
    },
    {
      title: "will it leave a mark?",
      body: "A small pink dot that usually fades within a few months. Darker skin tones can be left with a temporary pale or dark patch, which we will talk through before starting.",
    },
    {
      title: "can you treat tags near the eye?",
      body: "Yes, with care and local anaesthetic. Tags on the eyelid margin itself are better dealt with by an ophthalmologist and we will say so.",
    },
    {
      title: "should I try to remove one myself?",
      body: "No. Tying thread around a tag or cutting it off at home risks infection and a worse mark than the tag. It is a five-minute job done properly.",
    },
  ],
  pairings: ["mole-removal", "skin-assessment"],
  // No reviews yet. Add real, verified client reviews here as they come in
  // ({ author, rating, date, title, body }); the page invites visitors to leave
  // one while this list is empty. Never add invented reviews: publishing them as
  // genuine is illegal in many places.
  reviews: [],
});
