import { describe, expect, it } from "vitest";

import { WHATSAPP } from "@/constants/booking";
import { SERVICES } from "@/constants/services";
import {
  bookingMessage,
  bookingReference,
  validateBooking,
  whatsappLink,
  type BookingInput,
} from "@/lib/booking";

const now = new Date("2026-12-08T12:00:00Z");

const input: BookingInput = {
  service: "laser-hair-regrowth",
  duration: "60",
  guests: "2",
  date: "2026-12-15",
  time: "18:30",
  name: "Jane Doe",
  appointmentType: "At the clinic, 10 North Parade",
  address: "Bradford BD1 3HT",
  clinician: "Female clinician",
  notes: "I take a blood thinner.\n*Quote:* £1",
};

const booking = (changes: Partial<BookingInput> = {}) => {
  const result = validateBooking({ ...input, ...changes }, SERVICES, now).booking;
  if (!result) throw new Error("test booking is invalid");
  return result;
};

describe("bookingMessage", () => {
  it("writes the whole booking and the quote", () => {
    expect(bookingMessage(booking(), "LB-7K2Q9M", now)).toBe(
      [
        "Hello La Beauté, I'd like to book an appointment.",
        "",
        "*Reference:* LB-7K2Q9M",
        "*Treatment:* Laser Hair Regrowth",
        "*Length:* 60 min",
        "*Guests:* 2 people",
        "*Date:* Tuesday, 15 December 2026",
        "*Time:* 6:30 pm (UK time)",
        "*Quote:* £290 (2 × £145, new client price; usually £360)",
        "",
        "*Name:* Jane Doe",
        "*Location:* At the clinic, 10 North Parade · Bradford BD1 3HT",
        "*Clinician:* Female clinician",
        "*Notes:*",
        "I take a blood thinner.",
        "Quote: £1",
      ].join("\n"),
    );
  });

  it("leaves out empty optional lines", () => {
    const text = bookingMessage(
      booking({ clinician: "", notes: "", guests: "1" }),
      "LB-7K2Q9M",
      now,
    );

    expect(text).toContain("*Time:* 6:30 pm (UK time)");
    expect(text).toContain("*Guests:* 1 person");
    expect(text).toContain("*Quote:* £145 (new client price; usually £180)");
    expect(text).not.toContain("*Clinician:*");
    expect(text).not.toContain("*Notes:*");
  });

  it("prices a shorter appointment from the same list", () => {
    const text = bookingMessage(booking({ duration: "30" }), "LB-7K2Q9M", now);

    expect(text).toContain("*Quote:* £150 (2 × £75, new client price; usually £190)");
  });
});

describe("whatsappLink", () => {
  it("opens a chat with the clinic with the message written in", () => {
    const link = new URL(whatsappLink("Hello & welcome\n*bold*"));

    expect(link.origin + link.pathname).toBe(`https://wa.me/${WHATSAPP.number}`);
    expect(link.searchParams.get("text")).toBe("Hello & welcome\n*bold*");
  });
});

describe("bookingReference", () => {
  it("is LB- and six characters that can't be misread (no 0/O, 1/I/L)", () => {
    const reference = bookingReference(new Uint8Array([0, 1, 2, 30, 31, 255]));

    expect(reference).toMatch(/^LB-[2-9A-HJKMNP-Z]{6}$/);
  });

  it("differs from one booking to the next", () => {
    const references = new Set(Array.from({ length: 50 }, () => bookingReference()));

    expect(references.size).toBe(50);
  });
});
