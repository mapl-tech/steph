import { NextResponse } from "next/server";
import { DateTime } from "luxon";
import { BUSINESS } from "@/lib/config";
import { getBusyIntervals, isCalendarLive } from "@/lib/google-calendar";
import { availableSlots, dayWindow, isBookableDate, isOpenOn } from "@/lib/slots";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date");

  if (!date || !DATE_RE.test(date)) {
    return NextResponse.json(
      { error: "Provide a date as YYYY-MM-DD." },
      { status: 400 },
    );
  }

  const parsed = DateTime.fromISO(date, { zone: BUSINESS.timezone });
  if (!parsed.isValid) {
    return NextResponse.json({ error: "That date isn't valid." }, { status: 400 });
  }

  if (!isBookableDate(date)) {
    return NextResponse.json({ date, slots: [], closed: true, reason: "out-of-range" });
  }

  if (!isOpenOn(date)) {
    return NextResponse.json({ date, slots: [], closed: true, reason: "closed" });
  }

  try {
    const window = dayWindow(date);
    if (!window) {
      return NextResponse.json({ date, slots: [], closed: true });
    }
    const busy = await getBusyIntervals(window.timeMin, window.timeMax);
    const slots = availableSlots(date, busy);
    return NextResponse.json({ date, slots, closed: false, live: isCalendarLive() });
  } catch (err) {
    console.error("availability error", err);
    return NextResponse.json(
      { error: "Couldn't reach the calendar. Please try again in a moment." },
      { status: 502 },
    );
  }
}
