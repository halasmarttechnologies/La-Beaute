/** Options in the contact form's "Contact reason" select. The server accepts only these. */
export const CONTACT_REASONS = [
  "Bookings and consultations",
  "Treatments and services",
  "Pricing and packages",
  "Gift vouchers",
  "Feedback",
  "Partnerships and press",
  "Something else",
] as const;

/** Approved brand copy; the hours match the booking hours in `constants/booking.ts`. */
export const CONTACT_CONTENT = {
  heading: "contact us",
  intro: [
    "Have questions? Our team is always happy to answer them and point you towards the right treatment. Whether you want to learn more about our services, talk through your goals or book a consultation with one of our clinicians, we are here to help.",
    "Reach us by phone, by email or at our Bradford clinic, 10 North Parade, BD1 3HT. We look forward to welcoming you and supporting your journey to confidence.",
  ],
} as const;

/** The /book page. */
export const BOOKING_CONTENT = {
  heading: "book a consultation",
  intro: [
    "Choose your treatment, date and time, then tell us how you would like to be seen: at the clinic on North Parade, or online by video.",
    "When you send your booking, WhatsApp opens with it written out. Tap send, and our team confirms your appointment there.",
  ],
} as const;
