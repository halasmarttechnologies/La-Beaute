import { describe, expect, it } from "vitest";

import { BOOKING_DAYS } from "@/constants/booking";
import {
  bookableDates,
  dayParts,
  formatBookingDate,
  formatTime,
  isBookable,
  parseTime,
  startTimes,
  timeParam,
  clinicClock,
} from "@/lib/booking";

/** A moment given in the clinic's local time. December is GMT, so UTC. */
const clinic = (local: string) => new Date(`${local}Z`);

describe("clinicClock", () => {
  it("reads the date and time at the clinic, wherever the visitor is", () => {
    // 20:30 GMT is 00:30 the next day in Dubai, but still 20:30 in Bradford.
    expect(clinicClock(new Date("2026-12-08T20:30:00Z"))).toEqual({
      date: "2026-12-08",
      minutes: 20 * 60 + 30,
    });
  });

  it("follows British Summer Time", () => {
    // 12:00 UTC in July is 13:00 in Bradford.
    expect(clinicClock(new Date("2027-07-08T12:00:00Z"))).toEqual({
      date: "2027-07-08",
      minutes: 13 * 60,
    });
  });
});

describe("startTimes", () => {
  it("offers every half hour from 9 am to 7 pm on a later day", () => {
    const times = startTimes("2026-12-10", clinic("2026-12-08T12:00:00"));

    expect(times[0]).toBe(9 * 60);
    expect(times.at(-1)).toBe(19 * 60);
    expect(times).toHaveLength(21);
  });

  it("starts today's times at least two hours from now", () => {
    expect(startTimes("2026-12-08", clinic("2026-12-08T13:10:00"))[0]).toBe(15 * 60 + 30);
  });

  it("keeps the last appointment today only while it is two hours away", () => {
    expect(startTimes("2026-12-08", clinic("2026-12-08T16:59:00"))).toEqual([19 * 60]);
    expect(startTimes("2026-12-08", clinic("2026-12-08T17:01:00"))).toEqual([]);
  });

  it("offers nothing in the past or beyond the booking window", () => {
    const now = clinic("2026-12-08T12:00:00");

    expect(startTimes("2026-12-07", now)).toEqual([]);
    expect(startTimes("2027-01-30", now)).toEqual([]);
  });
});

describe("bookableDates", () => {
  it("lists today and the following days", () => {
    const dates = bookableDates(clinic("2026-12-08T12:00:00"));

    expect(dates[0]).toBe("2026-12-08");
    expect(dates).toHaveLength(BOOKING_DAYS);
    expect(dates.at(-1)).toBe("2027-01-06");
  });

  it("starts tomorrow once today has no times left", () => {
    expect(bookableDates(clinic("2026-12-08T18:00:00"))[0]).toBe("2026-12-09");
  });
});

describe("isBookable", () => {
  const now = clinic("2026-12-08T12:00:00");

  it.each([
    ["a listed time", "2026-12-10", 18 * 60 + 30, true],
    ["the last appointment", "2026-12-10", 19 * 60, true],
    ["a time between slots", "2026-12-10", 10 * 60 + 15, false],
    ["before opening", "2026-12-10", 8 * 60 + 30, false],
    ["a past day", "2026-12-01", 12 * 60, false],
    ["a day that doesn't exist", "2027-02-30", 12 * 60, false],
    ["text that isn't a date", "<script>", 12 * 60, false],
  ])("accepts %s: %s", (_case, date, minutes, expected) => {
    expect(isBookable(date, minutes, now)).toBe(expected);
  });
});

describe("parseTime and timeParam", () => {
  it.each([
    ["18:30", 18 * 60 + 30],
    ["09:00", 9 * 60],
    ["19:00", 19 * 60],
  ])("reads %s", (value, minutes) => {
    expect(parseTime(value)).toBe(minutes);
    expect(timeParam(minutes)).toBe(value);
  });

  it.each(["9:00", "25:00", "18:75", "18:30:00", "", "<script>"])("rejects %j", (value) => {
    expect(parseTime(value)).toBeNull();
  });
});

describe("formatting", () => {
  it.each([
    [9 * 60, "9:00 am"],
    [12 * 60, "12:00 pm"],
    [12 * 60 + 30, "12:30 pm"],
    [18 * 60 + 30, "6:30 pm"],
    [24 * 60, "Midnight"],
  ])("writes %i minutes as %s", (minutes, text) => {
    expect(formatTime(minutes)).toBe(text);
  });

  it("writes a date in full", () => {
    expect(formatBookingDate("2026-12-15")).toBe("Tuesday, 15 December 2026");
  });

  it("splits a date for the date picker", () => {
    expect(dayParts("2026-12-15")).toEqual({ weekday: "Tue", day: "15", month: "Dec" });
  });
});
