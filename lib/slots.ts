// Timezone-correct generation of one-hour appointment slots.
// All math is done in the studio's IANA timezone via Luxon, then stored as UTC
// ISO strings so the client and Google Calendar always agree on the instant.

import { DateTime, Interval } from "luxon";
import { BUSINESS } from "./config";

export type Slot = {
  /** Slot start as a UTC ISO string. */
  start: string;
  /** Slot end as a UTC ISO string. */
  end: string;
  /** Human label in the studio's timezone, e.g. "10:00 AM". */
  label: string;
};

export type BusyInterval = { start: string; end: string };

/** Luxon weekday (1=Mon … 7=Sun) → JS getDay index (0=Sun … 6=Sat). */
function jsWeekday(dt: DateTime): number {
  return dt.weekday % 7;
}

/** True when `dateISO` (YYYY-MM-DD) is a day the studio is open. */
export function isOpenOn(dateISO: string): boolean {
  const day = DateTime.fromISO(dateISO, { zone: BUSINESS.timezone });
  return day.isValid && BUSINESS.hours[jsWeekday(day)] !== null;
}

/**
 * Every one-hour slot the studio *could* offer on a given date, before removing
 * busy times and lead-time. Returns [] for closed days or invalid input.
 */
export function candidateSlots(dateISO: string): Slot[] {
  const tz = BUSINESS.timezone;
  const day = DateTime.fromISO(dateISO, { zone: tz }).startOf("day");
  if (!day.isValid) return [];

  const hours = BUSINESS.hours[jsWeekday(day)];
  if (!hours) return [];

  const [open, close] = hours;
  const slots: Slot[] = [];

  for (
    let minutes = open * 60;
    minutes + BUSINESS.slotMinutes <= close * 60;
    minutes += BUSINESS.slotMinutes
  ) {
    const start = day.plus({ minutes });
    const end = start.plus({ minutes: BUSINESS.slotMinutes });
    const startISO = start.toUTC().toISO();
    const endISO = end.toUTC().toISO();
    if (!startISO || !endISO) continue;
    slots.push({
      start: startISO,
      end: endISO,
      label: start.toFormat("h:mm a"),
    });
  }

  return slots;
}

/**
 * Remove slots that are in the past (respecting lead-time) or that overlap a
 * busy interval from the calendar.
 */
export function filterAvailable(
  slots: Slot[],
  busy: BusyInterval[],
  now: DateTime = DateTime.utc(),
): Slot[] {
  const earliest = now.plus({ hours: BUSINESS.leadTimeHours });
  const busyIntervals = busy
    .map((b) =>
      Interval.fromDateTimes(DateTime.fromISO(b.start), DateTime.fromISO(b.end)),
    )
    .filter((i) => i.isValid);

  return slots.filter((slot) => {
    const start = DateTime.fromISO(slot.start);
    if (start < earliest) return false;
    const slotInterval = Interval.fromDateTimes(
      start,
      DateTime.fromISO(slot.end),
    );
    return !busyIntervals.some((b) => b.overlaps(slotInterval));
  });
}

/** Available slots for a date given the calendar's busy intervals. */
export function availableSlots(dateISO: string, busy: BusyInterval[]): Slot[] {
  return filterAvailable(candidateSlots(dateISO), busy);
}

/** Widest UTC window we need to query the calendar for on a given date. */
export function dayWindow(dateISO: string): { timeMin: string; timeMax: string } | null {
  const day = DateTime.fromISO(dateISO, { zone: BUSINESS.timezone }).startOf("day");
  if (!day.isValid) return null;
  const timeMin = day.toUTC().toISO();
  const timeMax = day.plus({ days: 1 }).toUTC().toISO();
  if (!timeMin || !timeMax) return null;
  return { timeMin, timeMax };
}

/** Validate a YYYY-MM-DD date is within the bookable window. */
export function isBookableDate(dateISO: string): boolean {
  const day = DateTime.fromISO(dateISO, { zone: BUSINESS.timezone }).startOf("day");
  if (!day.isValid) return false;
  const today = DateTime.now().setZone(BUSINESS.timezone).startOf("day");
  const latest = today.plus({ days: BUSINESS.maxAdvanceDays });
  return day >= today && day <= latest;
}
