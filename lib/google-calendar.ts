// Google Calendar integration.
//
// LIVE mode (all four GOOGLE_* env vars set): reads free/busy and writes events
// to a real Google Calendar via OAuth2 + a long-lived refresh token, and emails
// the client a calendar invite.
//
// MOCK mode (env not configured): the studio still books end-to-end using an
// in-memory store, so the site is fully demoable out of the box. Bookings made
// in mock mode block their hour until the server restarts. See README.md.

import "server-only";
import { google } from "googleapis";
import { BUSINESS } from "./config";
import type { BusyInterval } from "./slots";

const CALENDAR_ID = process.env.GOOGLE_CALENDAR_ID || "primary";

export function isCalendarLive(): boolean {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID &&
      process.env.GOOGLE_CLIENT_SECRET &&
      process.env.GOOGLE_REFRESH_TOKEN,
  );
}

function getCalendar() {
  const auth = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
  );
  auth.setCredentials({ refresh_token: process.env.GOOGLE_REFRESH_TOKEN });
  return google.calendar({ version: "v3", auth });
}

// ---- Mock store (survives HMR in dev via globalThis) --------------------
type MockBooking = BusyInterval & { id: string };
const globalForMock = globalThis as unknown as { __stephBookings?: MockBooking[] };
const mockStore: MockBooking[] =
  globalForMock.__stephBookings ?? (globalForMock.__stephBookings = []);

// ---- Public API ---------------------------------------------------------

export async function getBusyIntervals(
  timeMin: string,
  timeMax: string,
): Promise<BusyInterval[]> {
  if (!isCalendarLive()) {
    return mockStore
      .filter((b) => b.end > timeMin && b.start < timeMax)
      .map(({ start, end }) => ({ start, end }));
  }

  const calendar = getCalendar();
  const res = await calendar.freebusy.query({
    requestBody: {
      timeMin,
      timeMax,
      timeZone: BUSINESS.timezone,
      items: [{ id: CALENDAR_ID }],
    },
  });

  const busy = res.data.calendars?.[CALENDAR_ID]?.busy ?? [];
  return busy
    .filter((b): b is { start: string; end: string } =>
      Boolean(b.start && b.end),
    )
    .map((b) => ({ start: b.start, end: b.end }));
}

export type BookingDetails = {
  serviceName: string;
  price: number;
  startISO: string;
  endISO: string;
  name: string;
  email: string;
  phone?: string;
  notes?: string;
};

export type BookingResult = { id: string; htmlLink?: string; live: boolean };

export async function createBooking(
  d: BookingDetails,
): Promise<BookingResult> {
  if (!isCalendarLive()) {
    const id = `mock_${mockStore.length + 1}`;
    mockStore.push({ id, start: d.startISO, end: d.endISO });
    return { id, live: false };
  }

  const calendar = getCalendar();
  const description = [
    `Service: ${d.serviceName} ($${d.price})`,
    `Client: ${d.name}`,
    `Email: ${d.email}`,
    d.phone ? `Phone: ${d.phone}` : null,
    d.notes ? `\nNotes: ${d.notes}` : null,
    `\nBooked via the ${BUSINESS.name} website.`,
  ]
    .filter(Boolean)
    .join("\n");

  const res = await calendar.events.insert({
    calendarId: CALENDAR_ID,
    sendUpdates: "all",
    requestBody: {
      summary: `${d.serviceName}: ${d.name}`,
      description,
      start: { dateTime: d.startISO, timeZone: BUSINESS.timezone },
      end: { dateTime: d.endISO, timeZone: BUSINESS.timezone },
      attendees: [{ email: d.email, displayName: d.name }],
      reminders: {
        useDefault: false,
        overrides: [
          { method: "email", minutes: 24 * 60 },
          { method: "popup", minutes: 120 },
        ],
      },
    },
  });

  return {
    id: res.data.id ?? "unknown",
    htmlLink: res.data.htmlLink ?? undefined,
    live: true,
  };
}
