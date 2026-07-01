import { NextResponse } from "next/server";
import { DateTime } from "luxon";
import { BUSINESS, serviceById } from "@/lib/config";
import { createBooking, getBusyIntervals } from "@/lib/google-calendar";
import {
  candidateSlots,
  filterAvailable,
  isBookableDate,
  isOpenOn,
} from "@/lib/slots";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Body = {
  serviceId?: unknown;
  start?: unknown;
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  notes?: unknown;
};

function str(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

export async function POST(request: Request) {
  let body: Body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 });
  }

  const serviceId = str(body.serviceId);
  const start = str(body.start);
  const name = str(body.name);
  const email = str(body.email);
  const phone = str(body.phone);
  const notes = str(body.notes).slice(0, 500);

  // --- Validate the human bits -------------------------------------------
  const service = serviceById(serviceId);
  if (!service) {
    return NextResponse.json({ error: "Please choose a service." }, { status: 400 });
  }
  if (name.length < 2) {
    return NextResponse.json({ error: "Please add your name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please add a valid email so I can send your invite." },
      { status: 400 },
    );
  }

  // --- Validate the slot is real, open, and bookable ---------------------
  const startDt = DateTime.fromISO(start);
  if (!startDt.isValid) {
    return NextResponse.json({ error: "That time isn't valid." }, { status: 400 });
  }

  const dateISO = startDt.setZone(BUSINESS.timezone).toISODate();
  if (!dateISO || !isBookableDate(dateISO) || !isOpenOn(dateISO)) {
    return NextResponse.json(
      { error: "That day isn't open for booking." },
      { status: 400 },
    );
  }

  const startMs = startDt.toUTC().toMillis();
  const slot = candidateSlots(dateISO).find(
    (s) => DateTime.fromISO(s.start).toMillis() === startMs,
  );
  if (!slot) {
    return NextResponse.json(
      { error: "That's not a bookable hour. Please pick a listed time." },
      { status: 400 },
    );
  }

  // --- Race guard: is the hour still free right now? ---------------------
  try {
    const busy = await getBusyIntervals(slot.start, slot.end);
    const stillFree = filterAvailable([slot], busy).length === 1;
    if (!stillFree) {
      return NextResponse.json(
        { error: "Sorry, that hour was just taken. Please choose another." },
        { status: 409 },
      );
    }

    const result = await createBooking({
      serviceName: service.name,
      price: service.price,
      startISO: slot.start,
      endISO: slot.end,
      name,
      email,
      phone: phone || undefined,
      notes: notes || undefined,
    });

    return NextResponse.json({
      ok: true,
      live: result.live,
      htmlLink: result.htmlLink,
      booking: {
        service: service.name,
        price: service.price,
        start: slot.start,
        end: slot.end,
        label: slot.label,
        date: DateTime.fromISO(slot.start)
          .setZone(BUSINESS.timezone)
          .toFormat("cccc, LLLL d"),
        name,
        email,
      },
    });
  } catch (err) {
    console.error("booking error", err);
    return NextResponse.json(
      { error: "Something went wrong saving your booking. Please try again." },
      { status: 502 },
    );
  }
}
