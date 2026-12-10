import { describe, expect, it } from "vitest";

import { OFFER } from "@/constants/booking";
import { formatGbp, quote } from "@/lib/booking";

const now = new Date("2026-12-08T12:00:00Z");

describe("quote", () => {
  it("prices one person at the offer price, with the regular price and the saving", () => {
    expect(quote(60, 1, now)).toEqual({
      perPerson: 145,
      regularPerPerson: 180,
      guests: 1,
      total: 145,
      regularTotal: 180,
      saving: 35,
      offer: true,
    });
  });

  it.each([
    [30, 75, 95],
    [90, 200, 250],
  ])("prices %i minutes at £%i (usually £%i)", (minutes, price, regular) => {
    expect(quote(minutes, 1, now)).toMatchObject({ perPerson: price, regularPerPerson: regular });
  });

  it("multiplies by the number of people", () => {
    expect(quote(90, 2, now)).toMatchObject({ total: 400, regularTotal: 500, saving: 100 });
  });

  it("leaves a length without a listed price to the team", () => {
    expect(quote(75, 1, now)).toBeNull();
  });

  it("switches back to regular prices once the offer ends", () => {
    const ended = { ...OFFER, endsAt: "2026-12-01T00:00:00Z" };

    expect(quote(60, 1, now, ended)).toMatchObject({
      perPerson: 180,
      saving: 0,
      offer: false,
    });
  });

  it("keeps the offer while its end is still ahead", () => {
    const running = { ...OFFER, endsAt: "2026-12-21T00:00:00Z" };

    expect(quote(60, 1, now, running)).toMatchObject({ perPerson: 145, offer: true });
  });
});

describe("formatGbp", () => {
  it("writes amounts with a thousands separator", () => {
    expect(formatGbp(1380)).toBe("£1,380");
  });
});
