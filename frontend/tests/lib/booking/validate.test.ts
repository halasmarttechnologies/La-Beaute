import { describe, expect, it } from "vitest";

import { SERVICES } from "@/constants/services";
import { BOOKING_LIMITS, validateBooking, type BookingInput } from "@/lib/booking";

const now = new Date("2026-12-08T12:00:00Z");

const valid: BookingInput = {
  service: "laser-hair-regrowth",
  duration: "60",
  guests: "2",
  date: "2026-12-10",
  time: "18:30",
  name: "  Jane   Doe ",
  appointmentType: "At the clinic, 10 North Parade",
  address: "Bradford BD1 3HT",
  clinician: "Female clinician",
  notes: "I take a blood thinner.",
};

const check = (changes: Partial<BookingInput>) =>
  validateBooking({ ...valid, ...changes }, SERVICES, now);

describe("validateBooking", () => {
  it("accepts a complete booking and tidies what was typed", () => {
    const { booking, errors } = check({});

    expect(errors).toEqual({});
    expect(booking).toMatchObject({
      service: { name: "Laser Hair Regrowth" },
      minutes: 60,
      guests: 2,
      date: "2026-12-10",
      time: 18 * 60 + 30,
      name: "Jane Doe",
      appointmentType: "At the clinic, 10 North Parade",
      clinician: "Female clinician",
    });
  });

  it("treats the clinician preference and notes as optional", () => {
    expect(check({ clinician: "", notes: "" }).errors).toEqual({});
  });

  it.each<[keyof BookingInput, string]>([
    ["service", "treatment-of-the-day"],
    ["duration", "75"],
    ["guests", "0"],
    ["guests", "9"],
    ["guests", "two"],
    ["date", ""],
    ["date", "2026-12-01"],
    ["time", ""],
    ["time", "10:15"],
    ["name", "   "],
    ["appointmentType", "At your home"],
    ["address", ""],
    ["clinician", "Anyone at all"],
  ])("rejects %s = %j", (field, value) => {
    const { booking, errors } = check({ [field]: value });

    expect(booking).toBeNull();
    expect(errors).toHaveProperty(field === "duration" ? "duration" : field);
  });

  it.each([
    ["name", BOOKING_LIMITS.name],
    ["address", BOOKING_LIMITS.address],
    ["notes", BOOKING_LIMITS.notes],
  ] as const)("rejects a %s longer than %i characters", (field, limit) => {
    expect(check({ [field]: "a".repeat(limit + 1) }).errors).toHaveProperty(field);
  });

  it("rejects a time that has passed since the page was opened", () => {
    const late = new Date("2026-12-10T17:00:00Z");

    expect(validateBooking(valid, SERVICES, late).errors).toHaveProperty("time");
  });
});
