import type { BlogPost } from "@/components/blog";
import { PHOTOS } from "@/constants/photos";

/**
 * Blog posts, newest first. To publish one, add an entry: it gets its own page at
 * /blogs/<slug> automatically (pre-built at deploy time). General information about skin
 * and hair care, not medical advice.
 */
export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: "hydrafacial-or-a-traditional-facial",
    title: "HydraFacial or a traditional facial?",
    excerpt:
      "They are not the same treatment with a different name. What each one actually does, and when a salon facial is the better buy.",
    category: "Treatments",
    date: "2026-12-09",
    readingMinutes: 4,
    imageSrc: PHOTOS.hydrafacial.src,
    imageAlt: PHOTOS.hydrafacial.alt,
    sections: [
      {
        paragraphs: [
          "People often use the two interchangeably, then wonder why the price is different. They are built around different ideas.",
        ],
      },
      {
        heading: "What a traditional facial does",
        paragraphs: [
          "Cleansing, steam, manual extraction, a mask and massage, by hand. It is relaxing, it is good for the skin, and a skilled therapist can do a great deal with it. Extraction is done with fingers or a loop, which is where most of the redness afterwards comes from.",
        ],
      },
      {
        heading: "What a HydraFacial does",
        paragraphs: [
          "The same four jobs — cleanse, exfoliate, extract, hydrate — but through a device. Vortex suction lifts debris out of the pore instead of squeezing it out, and serums are drawn in under the same action. It is more consistent, more measurable and far less irritating.",
        ],
      },
      {
        heading: "Which should you book?",
        paragraphs: [
          "If you want an hour of calm and your skin is behaving, a traditional facial is lovely and usually cheaper. If you have congestion, blackheads, dullness or dehydration you want visibly shifted before an event, book the HydraFacial. It is the one with no downtime and a result you can see walking out.",
        ],
      },
      {
        heading: "The honest caveat",
        paragraphs: [
          "Neither is a treatment for acne, pigmentation or lines on its own. They make skin healthier and brighter; they do not replace a course aimed at a specific problem. If that is what you need, start with a skin assessment instead.",
        ],
      },
    ],
  },
  {
    slug: "anti-wrinkle-injections-or-dermal-fillers",
    title: "Anti-wrinkle injections or dermal fillers?",
    excerpt:
      "One relaxes muscle, the other replaces volume. Confusing the two is the most common reason people end up disappointed.",
    category: "Treatments",
    date: "2026-11-27",
    readingMinutes: 4,
    imageSrc: PHOTOS.nonSurgicalFacelift.src,
    imageAlt: PHOTOS.nonSurgicalFacelift.alt,
    sections: [
      {
        heading: "They do opposite jobs",
        paragraphs: [
          "Anti-wrinkle injections soften the muscle that creases the skin. Fillers add volume back where it has been lost. One stops a line forming; the other fills a line that is already there at rest.",
        ],
      },
      {
        heading: "A simple test",
        paragraphs: [
          "Look in a mirror with your face still. A line you can only see when you frown, smile or raise your brows is a muscle line, and anti-wrinkle treatment is the answer. A line or hollow that is there when your face is relaxed is a volume problem, and filler is the answer.",
        ],
      },
      {
        heading: "How long each lasts",
        paragraphs: [
          "Anti-wrinkle treatment lasts three to four months at first, often longer once you have had a few. Filler lasts six to eighteen months depending on the area and how quickly you metabolise it.",
        ],
      },
      {
        heading: "Often it is both",
        paragraphs: [
          "The two are frequently combined — relaxing the forehead while restoring the temples, for instance. They are planned together at the consultation, not chosen off a menu.",
        ],
      },
    ],
  },
  {
    slug: "how-often-should-you-have-a-hydrafacial",
    title: "How often should you have a HydraFacial?",
    excerpt:
      "Once a month, once a season, or only before an event? A simple guide to finding a rhythm that suits your skin.",
    category: "Guides",
    date: "2026-11-20",
    readingMinutes: 4,
    imageSrc: PHOTOS.facial.src,
    imageAlt: PHOTOS.facial.alt,
    sections: [
      {
        paragraphs: [
          "There is no single right answer: it depends on what your skin is doing and what you want from the treatment. These are the rhythms most of our clients settle into.",
        ],
      },
      {
        heading: "For general maintenance",
        paragraphs: [
          "Every four to six weeks matches the skin's own renewal cycle. It is often enough to keep congestion and dullness from building up, and easy to plan around.",
        ],
      },
      {
        heading: "For acne and congestion",
        paragraphs: [
          "We usually start closer together, every two to three weeks for the first few sessions, then space them out once the skin has settled.",
        ],
      },
      {
        heading: "Before an event",
        paragraphs: [
          "There is no downtime, so a HydraFacial suits the week of a wedding or a shoot. If it is your first one, book it a few days ahead rather than the morning of.",
        ],
      },
    ],
  },
  {
    slug: "what-causes-dark-under-eye-circles",
    title: "What causes dark under-eye circles?",
    excerpt:
      "It is usually not sleep. Four different causes that look identical in the mirror, and what actually helps each one.",
    category: "Guides",
    date: "2026-11-13",
    readingMinutes: 5,
    imageSrc: PHOTOS.underEyeTreatment.src,
    imageAlt: PHOTOS.underEyeTreatment.alt,
    sections: [
      {
        paragraphs: [
          "Dark circles are the single most common thing people ask us about, and the one where the wrong treatment does the most harm. Four things cause them, and they need four different answers.",
        ],
      },
      {
        heading: "1. Shadow from a hollow",
        paragraphs: [
          "Volume under the eye drops with age, leaving a groove that casts a shadow. The skin itself is not dark at all; it only looks it. This is the one filler genuinely fixes.",
        ],
      },
      {
        heading: "2. Pigment in the skin",
        paragraphs: [
          "Common in deeper skin tones and often hereditary, sometimes made worse by rubbing or eczema. Filler does nothing here. Pigment-targeting treatment and sun protection do.",
        ],
      },
      {
        heading: "3. Visible vessels",
        paragraphs: [
          "The skin under the eye is the thinnest on the body. When it thins further, the blue-purple of the vessels beneath starts to show. Skin boosters and polynucleotides thicken the skin; filler placed here can make the area look grey.",
        ],
      },
      {
        heading: "4. True puffiness",
        paragraphs: [
          "Fat pads pushing forward create a bag with a shadow under it. No injectable corrects that, and anything added usually makes it heavier. This is a surgical question, and we will tell you so rather than sell you something.",
        ],
      },
      {
        heading: "Why the distinction matters",
        paragraphs: [
          "Most under-eye filler that goes wrong goes wrong because it was used on the wrong cause. Ten minutes in good light at a consultation settles which one you have, and it is free.",
        ],
      },
    ],
  },
  {
    slug: "fillers-or-a-non-surgical-facelift",
    title: "Fillers or a non-surgical facelift?",
    excerpt:
      "Two very different answers to the same question. Here is how we decide between them at the consultation.",
    category: "Treatments",
    date: "2026-11-06",
    readingMinutes: 3,
    imageSrc: PHOTOS.dermalFillers.src,
    imageAlt: PHOTOS.dermalFillers.alt,
    sections: [
      {
        heading: "Choose dermal fillers if…",
        paragraphs: [
          "one area bothers you: thin lips, flat cheeks, a soft jawline or the lines from nose to mouth. Filler replaces lost volume exactly where it has gone.",
        ],
      },
      {
        heading: "Choose a non-surgical facelift if…",
        paragraphs: [
          "it is the whole face that looks tired rather than one feature. The plan combines anti-wrinkle treatment, skin boosters and collagen stimulation, staged across appointments.",
        ],
      },
      {
        heading: "And sometimes, neither",
        paragraphs: [
          "Where skin has loosened significantly, no injectable will lift it, and we will say so. An honest no is part of what a consultation is for.",
        ],
      },
    ],
  },
  {
    slug: "how-long-do-results-really-last",
    title: "How long do results really last?",
    excerpt:
      "A realistic timeline for fillers, anti-wrinkle treatment, HydraFacial and pigmentation work — without the marketing numbers.",
    category: "Guides",
    date: "2026-10-30",
    readingMinutes: 5,
    imageSrc: PHOTOS.consultation.src,
    imageAlt: PHOTOS.consultation.alt,
    sections: [
      {
        paragraphs: [
          "Every treatment page in the industry quotes a best case. Here is what we actually see, and what makes the difference between the top and the bottom of each range.",
        ],
      },
      {
        heading: "Dermal fillers: 6 to 18 months",
        paragraphs: [
          "Lips are at the short end because they move constantly. Cheeks, temples and jawline last longest. A fast metabolism, heavy exercise and smoking all shorten it. The first time usually lasts less than the second.",
        ],
      },
      {
        heading: "Anti-wrinkle injections: 3 to 4 months",
        paragraphs: [
          "Shorter at first. With regular treatment the muscle weakens and intervals stretch out, sometimes to five or six months. Chasing it every eight weeks is unnecessary and not advisable.",
        ],
      },
      {
        heading: "HydraFacial: 3 to 6 weeks",
        paragraphs: [
          "The glow is immediate and fades as the skin turns over. Monthly keeps it steady. It is maintenance, not a one-off fix, and we would rather you knew that before booking.",
        ],
      },
      {
        heading: "Pigmentation and melasma: ongoing",
        paragraphs: [
          "A course fades what is there. Whether it stays faded depends almost entirely on daily SPF. Without it, pigmentation returns within a season, and no clinic can prevent that for you.",
        ],
      },
      {
        heading: "Micro-needling: cumulative",
        paragraphs: [
          "Collagen built over a course of three to six sessions lasts a year or more, but it ages alongside the rest of you. An annual top-up session holds the ground you gained.",
        ],
      },
    ],
  },
  {
    slug: "five-ways-to-protect-your-results",
    title: "Five simple ways to protect your results",
    excerpt:
      "Aftercare is where the result is won or lost. Five habits that keep what you have paid for.",
    category: "Aftercare",
    date: "2026-10-23",
    readingMinutes: 5,
    imageSrc: PHOTOS.skinAssessment.src,
    imageAlt: PHOTOS.skinAssessment.alt,
    sections: [
      {
        heading: "1. Wear SPF 50 every day",
        paragraphs: [
          "All year, not just in summer. Nothing undoes pigmentation treatment faster than unprotected sun.",
        ],
      },
      {
        heading: "2. Leave the area alone",
        paragraphs: [
          "No make-up, scrubbing or picking for the rest of the day after treatment, and wash your hands before touching your face.",
        ],
      },
      {
        heading: "3. Skip the heat",
        paragraphs: [
          "No gym, sauna, steam room or hot yoga for 24 to 48 hours. Heat increases swelling and bruising.",
        ],
      },
      {
        heading: "4. Keep the routine simple",
        paragraphs: [
          "Pause retinoids and acid exfoliants for a few days either side of treatment, then reintroduce them one at a time.",
        ],
      },
      {
        heading: "5. Come to your review",
        paragraphs: [
          "The review appointment is where we see how the result settled and adjust the plan. It is included, so use it.",
        ],
      },
    ],
  },
  {
    slug: "laser-hair-regrowth-or-micro-needling",
    title: "Laser regrowth or micro-needling for hair loss?",
    excerpt:
      "Two of the most asked-about options for thinning hair, what the evidence supports, and why they are often used together.",
    category: "Hair",
    date: "2026-10-16",
    readingMinutes: 5,
    imageSrc: PHOTOS.scalpAnalysis.src,
    imageAlt: PHOTOS.scalpAnalysis.alt,
    sections: [
      {
        heading: "What low-level laser does",
        paragraphs: [
          "Light at specific wavelengths increases blood flow and cellular activity around the follicle. It is painless, there is nothing to recover from, and it works best on follicles that are still producing hair but producing it thinner each cycle.",
        ],
      },
      {
        heading: "What scalp micro-needling does",
        paragraphs: [
          "Controlled micro-channels trigger a wound-healing response, releasing growth factors around the follicle. It also lets topical treatments reach far deeper than they would on intact skin, which is a large part of its value.",
        ],
      },
      {
        heading: "Which is better?",
        paragraphs: [
          "Neither, on its own, for most people. Laser suits early, diffuse thinning and anyone who wants nothing invasive. Micro-needling suits more established thinning and pairs well with PRP. Used together, they do different jobs at the same follicle.",
        ],
      },
      {
        heading: "What neither can do",
        paragraphs: [
          "Bring back a follicle that has closed. If an area has been bare for years, no amount of either will change it, and a clinic that promises otherwise is not being straight with you. That is why the consultation comes first.",
        ],
      },
      {
        heading: "The timeline",
        paragraphs: [
          "Shedding slows at two to three months. Visible density takes four to six, because hair grows about a centimetre a month and nothing speeds that up. We photograph the same areas each visit so progress is measured rather than guessed.",
        ],
      },
    ],
  },
  {
    slug: "hair-thinning-what-to-know",
    title: "Hair thinning: what to know before you treat it",
    excerpt:
      "When to act, what laser and micro-needling can realistically do, and the timeline to expect.",
    category: "Hair",
    date: "2026-10-09",
    readingMinutes: 4,
    imageSrc: PHOTOS.scalpInjection.src,
    imageAlt: PHOTOS.scalpInjection.alt,
    sections: [
      {
        heading: "Act early",
        paragraphs: [
          "Treatment works on follicles that are thinning, not on ones that are gone. The earlier you start, the more there is to save.",
        ],
      },
      {
        heading: "Rule out the obvious first",
        paragraphs: [
          "Thyroid problems, iron deficiency, recent illness and some medications all cause hair loss. We check for these before planning anything, and a few cases need a GP rather than a clinic.",
        ],
      },
      {
        heading: "Expect months, not weeks",
        paragraphs: [
          "Shedding usually slows at two to three months. Visible regrowth takes four to six, because that is simply how fast hair grows. We photograph the same areas each visit so the change can be measured.",
        ],
      },
    ],
  },
  {
    slug: "is-prp-safe",
    title: "Is PRP safe? What to know before you book",
    excerpt:
      "Platelet-rich plasma uses your own blood. That makes it unusually safe — but it does not make it right for everyone.",
    category: "Treatments",
    date: "2026-10-02",
    readingMinutes: 4,
    imageSrc: PHOTOS.plasmaTreatment.src,
    imageAlt: PHOTOS.plasmaTreatment.alt,
    sections: [
      {
        heading: "What it actually is",
        paragraphs: [
          "A small blood sample is spun in a centrifuge to separate the plasma and concentrate the platelets. That concentrate is then worked back into the skin or scalp, usually alongside micro-needling.",
        ],
      },
      {
        heading: "Why the safety profile is good",
        paragraphs: [
          "Nothing foreign is introduced, so there is no risk of an allergic reaction to the product itself. The risks that remain are the ordinary ones of any needle: bruising, swelling, and infection if aftercare is ignored.",
        ],
      },
      {
        heading: "Where it is not suitable",
        paragraphs: [
          "Blood disorders, active infection, some cancers, anticoagulant medication and pregnancy are all reasons to postpone or avoid it. This is why we take a medical history properly rather than as a formality.",
        ],
      },
      {
        heading: "What to expect from a session",
        paragraphs: [
          "Around 45 to 60 minutes, including the blood draw and numbing time. Redness for a day or two. A course of three, four to six weeks apart, is standard, with results building over the months that follow.",
        ],
      },
    ],
  },
  {
    slug: "mole-removal-done-cosmetically",
    title: "Having a mole removed: what to know first",
    excerpt:
      "Cosmetic removal is quick and safe — as long as the mole has been checked properly. Here is the part that matters.",
    category: "Guides",
    date: "2026-09-18",
    readingMinutes: 4,
    imageSrc: PHOTOS.moleRemoval.src,
    imageAlt: PHOTOS.moleRemoval.alt,
    sections: [
      {
        heading: "The assessment is the important bit",
        paragraphs: [
          "A mole removed for cosmetic reasons must be benign. Any mole that has changed in size, shape or colour, that bleeds, itches, or has an irregular border or more than one colour, belongs with your GP or a dermatologist first. A good clinic will send you there rather than book you in.",
        ],
      },
      {
        heading: "How it is removed",
        paragraphs: [
          "Cautery for small raised moles, laser for flat pigmented ones, minor excision under local anaesthetic for anything larger or deeper. The method is chosen by what the mole is and where it sits, not by preference or price.",
        ],
      },
      {
        heading: "About the scar",
        paragraphs: [
          "There is always a mark. Excision leaves a fine line; cautery and laser leave a small pink patch that fades over several months. Anyone promising no scar at all is overselling. Daily sunscreen on the site for at least three months makes a real difference to how it settles.",
        ],
      },
      {
        heading: "Do not do it at home",
        paragraphs: [
          "Removal creams and DIY kits sold online burn the skin unpredictably, and worse, they destroy the tissue that would have been examined if the mole turned out to be a problem. It is a short appointment done properly.",
        ],
      },
    ],
  },
  {
    slug: "choosing-an-aesthetic-clinic-in-bradford",
    title: "Choosing an aesthetic clinic: what to ask",
    excerpt:
      "The industry is barely regulated. Seven questions that separate a clinic worth trusting from one worth walking out of.",
    category: "Guides",
    date: "2026-09-04",
    readingMinutes: 5,
    imageSrc: PHOTOS.treatmentRoom.src,
    imageAlt: PHOTOS.treatmentRoom.alt,
    sections: [
      {
        paragraphs: [
          "In the UK, almost anyone can inject almost anyone after a weekend course. Price is the worst way to choose, and social media is not much better. Ask these instead.",
        ],
      },
      {
        heading: "1. Who is treating me, and what are they qualified in?",
        paragraphs: [
          "You are entitled to a straight answer and to see the registration. A nurse, doctor, dentist or pharmacist prescriber has a regulator to answer to.",
        ],
      },
      {
        heading: "2. What product are you using, and can I see the box?",
        paragraphs: [
          "Named, licensed, sealed in front of you. If a clinic will not say what brand it is or where it came from, that is your answer.",
        ],
      },
      {
        heading: "3. What happens if something goes wrong?",
        paragraphs: [
          "Ask specifically whether they keep hyaluronidase on site for filler emergencies, and who you ring at nine in the evening. A clinic without a plan has not thought about it.",
        ],
      },
      {
        heading: "4. Is there a consultation before the needle?",
        paragraphs: [
          "Treatment on the same day as a first consultation is not automatically wrong, but being handed a form in the chair is. You should have time to read, ask and leave.",
        ],
      },
      {
        heading: "5. What will this not fix?",
        paragraphs: [
          "The most useful question you can ask. Anyone who says a treatment will solve everything you pointed at is not planning, they are selling.",
        ],
      },
      {
        heading: "6. Are the before-and-after photos yours?",
        paragraphs: [
          "Same lighting, same angle, same person, taken in that clinic. Stock images and borrowed results are more common than you would think.",
        ],
      },
      {
        heading: "7. Why is it so cheap?",
        paragraphs: [
          "Deals that undercut everyone locally usually mean diluted product, unlicensed product, or an injector working without insurance. Correcting bad work costs far more than having it done properly.",
        ],
      },
    ],
  },
];
