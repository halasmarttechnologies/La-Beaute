import { BOOKING_DAYS, BOOKING_HOURS, CLINIC, MIN_NOTICE_MINUTES } from "@/constants/booking";
import { LOCALE, messages } from "@/i18n";

/**
 * When appointments can start. Every date and time here is the clinic's local time, whatever
 * the visitor's own time zone, so someone booking from abroad still picks 4pm in Bradford.
 * Functions take `now` instead of reading the clock, so they are easy to test and the page
 * and the form always agree on what "now" is.
 */

const MINUTE = 60_000;
const DAY_MINUTES = 24 * 60;

/** Every start time of a day, in minutes after midnight (9:00 am … 7:00 pm). */
const ALL_START_TIMES: readonly number[] = Array.from(
  { length: (BOOKING_HOURS.last - BOOKING_HOURS.first) / BOOKING_HOURS.step + 1 },
  (_, index) => BOOKING_HOURS.first + index * BOOKING_HOURS.step,
);

export interface ClinicClock {
  /** Today's date at the clinic, e.g. "2026-12-08". */
  readonly date: string;
  /** Minutes since midnight at the clinic. */
  readonly minutes: number;
}

/**
 * The clinic's wall clock, in parts. `en-CA` writes the date as "YYYY-MM-DD" and `hourCycle`
 * "h23" writes midnight as "00", so both parse directly. The IANA zone handles British
 * Summer Time, so the clinic's hours never shift twice a year.
 */
const CLINIC_CLOCK = new Intl.DateTimeFormat("en-CA", {
  timeZone: CLINIC.timeZone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** The date and time at the clinic at `now`. */
export function clinicClock(now: Date): ClinicClock {
  const parts = Object.fromEntries(
    CLINIC_CLOCK.formatToParts(now).map(({ type, value }) => [type, value]),
  );
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const utcMidnight = (date: string) => new Date(`${date}T00:00:00Z`);

/** True for a real calendar date written "YYYY-MM-DD" (so "2027-02-30" is false). */
export function isIsoDate(value: string): boolean {
  if (!ISO_DATE.test(value)) return false;
  const date = utcMidnight(value);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

/** The date `days` after `date` (both "YYYY-MM-DD"). */
export function addDays(date: string, days: number): string {
  const result = utcMidnight(date);
  result.setUTCDate(result.getUTCDate() + days);
  return result.toISOString().slice(0, 10);
}

const daysBetween = (from: string, to: string) =>
  Math.round((utcMidnight(to).getTime() - utcMidnight(from).getTime()) / (DAY_MINUTES * MINUTE));

/**
 * Start times still open on `date`: none outside the booking window, and on today only those
 * at least `MIN_NOTICE_MINUTES` away. Midnight counts as the end of `date`.
 */
export function startTimes(date: string, now: Date): number[] {
  if (!isIsoDate(date)) return [];
  const clock = clinicClock(now);
  const dayOffset = daysBetween(clock.date, date);
  if (dayOffset < 0 || dayOffset >= BOOKING_DAYS) return [];

  return ALL_START_TIMES.filter(
    (minutes) => dayOffset * DAY_MINUTES + minutes - clock.minutes >= MIN_NOTICE_MINUTES,
  );
}

/** Dates that still have at least one start time, from today on. */
export function bookableDates(now: Date): string[] {
  const today = clinicClock(now).date;
  return Array.from({ length: BOOKING_DAYS }, (_, index) => addDays(today, index)).filter(
    (date) => startTimes(date, now).length > 0,
  );
}

export function isBookable(date: string, minutes: number, now: Date): boolean {
  return startTimes(date, now).includes(minutes);
}

const TIME = /^([01]\d|2[0-4]):([0-5]\d)$/;

/** Reads a start time written "HH:MM" ("24:00" is midnight); `null` for anything else. */
export function parseTime(value: string): number | null {
  const match = TIME.exec(value);
  if (!match) return null;
  const minutes = Number(match[1]) * 60 + Number(match[2]);
  return minutes > DAY_MINUTES ? null : minutes;
}

/** Writes a start time as "HH:MM", the form used in links and form values. */
export function timeParam(minutes: number): string {
  const hours = String(Math.floor(minutes / 60)).padStart(2, "0");
  return `${hours}:${String(minutes % 60).padStart(2, "0")}`;
}

/** A start time as people read it: "9:00 am", "6:30 pm", "Midnight". */
export function formatTime(minutes: number): string {
  if (minutes === DAY_MINUTES) return messages.booking.midnight;
  const hours = Math.floor(minutes / 60);
  const clock = `${hours % 12 || 12}:${String(minutes % 60).padStart(2, "0")}`;
  return `${clock} ${hours < 12 ? "am" : "pm"}`;
}

// Dates are calendar days, not moments, so they are formatted in UTC to stay on the same day.
const FULL_DATE = new Intl.DateTimeFormat(LOCALE, {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const WEEKDAY = new Intl.DateTimeFormat(LOCALE, { weekday: "short", timeZone: "UTC" });
const MONTH = new Intl.DateTimeFormat(LOCALE, { month: "short", timeZone: "UTC" });

/** "Tuesday, 15 December 2026". */
export function formatBookingDate(date: string): string {
  return FULL_DATE.format(utcMidnight(date));
}

/** The parts shown on a date button: "Tue", "15", "Dec". */
export function dayParts(date: string): { weekday: string; day: string; month: string } {
  const value = utcMidnight(date);
  return {
    weekday: WEEKDAY.format(value),
    day: String(value.getUTCDate()),
    month: MONTH.format(value),
  };
}
