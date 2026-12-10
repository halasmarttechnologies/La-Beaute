/**
 * Everything the booking flow depends on that the clinic may change: where bookings go,
 * when appointments can start, and what they cost. Change it here; the treatment pages, the
 * /book page and the WhatsApp message all follow.
 */

/** La Beauté's WhatsApp line. Bookings arrive here as a ready-to-send message. */
export const WHATSAPP = {
  /** As people read it. */
  display: "+44 7894 428853",
  /** As wa.me wants it: the international number, digits only. */
  number: "447894428853",
} as const;

/** The clinic. Appointments are made in its local time, wherever the visitor is. */
export const CLINIC = {
  name: "La Beauté Aesthetics",
  street: "10 North Parade",
  city: "Bradford",
  postcode: "BD1 3HT",
  country: "United Kingdom",
  countryCode: "GB",
  email: "info@la-beaute.co.uk",
  /** As people read it; the WhatsApp number above is the same line. */
  phone: "07894 428853",
  mapUrl: "https://maps.app.goo.gl/D1N1PminwHT6Uutr6",
  /** IANA zone, so British Summer Time is handled for us. */
  timeZone: "Europe/London",
} as const;

/** The clinic's social accounts, in the order they are shown. */
export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/labeauteaesthetic" },
  { label: "Facebook", href: "https://www.facebook.com/share/oHjPcBZgrdgPCQh7/" },
  { label: "TikTok", href: "https://www.tiktok.com/@labeauteaestheticclinic" },
  { label: "Snapchat", href: "https://snapchat.com/t/3sBUEumV" },
] as const;

/** Start times, in minutes after midnight. The clinic opens at 9am; last appointment 7pm. */
export const BOOKING_HOURS = {
  /** First start: 9:00 am. */
  first: 9 * 60,
  /** Last start: 7:00 pm. */
  last: 19 * 60,
  /** Minutes between start times. */
  step: 30,
} as const;

/** A same-day booking must start at least this far ahead, so the clinic can prepare. */
export const MIN_NOTICE_MINUTES = 120;

/** How many days can be booked, today included. */
export const BOOKING_DAYS = 30;

/** Most people in one booking, e.g. 2 for a pair of friends. */
export const MAX_GUESTS = 4;

/** Where the appointment takes place. */
export const APPOINTMENT_TYPES = [
  "At the clinic, 10 North Parade",
  "Online video consultation",
] as const;

export const CLINICIAN_PREFERENCES = [
  "No preference",
  "Female clinician",
  "Male clinician",
] as const;

/**
 * Prices per person in GBP, by appointment length; the same for every treatment. A length
 * missing here is quoted by the team on WhatsApp. PLACEHOLDER: confirm with the clinic
 * before launch.
 */
export const REGULAR_PRICES: Readonly<Record<number, number>> = {
  30: 95,
  45: 145,
  60: 180,
  90: 250,
};

/** A limited-time price list shown with the regular price struck through. */
export const OFFER = {
  name: "New client offer",
  note: "First visit only",
  /** e.g. "60-minute treatment, £145 · usually £180 · save 19% on every length". */
  summary: "60-minute treatment £145 · usually £180 · save up to 21% on your first visit",
  prices: { 30: 75, 45: 115, 60: 145, 90: 200 } as Readonly<Record<number, number>>,
  /**
   * When the offer ends, as a UK date and time (e.g. "2027-01-31T00:00:00Z"). After it,
   * regular prices show everywhere without a code change. `null` runs it until removed.
   */
  endsAt: null as string | null,
} as const;
