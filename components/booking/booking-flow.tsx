"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { DateTime } from "luxon";
import { Calendar } from "./calendar";
import { AuraBlob } from "@/components/aura";
import { Swatch } from "@/components/swatch";
import type { Service, StudioPublicConfig } from "@/lib/config";

type Slot = { start: string; end: string; label: string };
type Step = "service" | "date" | "time" | "details";
type SlotState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "loaded"; slots: Slot[] }
  | { kind: "closed" }
  | { kind: "error"; message: string };

const STEPS: { id: Step; label: string }[] = [
  { id: "service", label: "Service" },
  { id: "date", label: "Date" },
  { id: "time", label: "Time" },
  { id: "details", label: "Your details" },
];

type Confirmation = {
  service: string;
  price: number;
  date: string;
  label: string;
  live: boolean;
  htmlLink?: string;
};

export function BookingFlow({
  services,
  config,
  initialServiceId,
  businessName,
  instagram,
}: {
  services: Service[];
  config: StudioPublicConfig;
  initialServiceId?: string;
  businessName: string;
  instagram: string;
}) {
  const initialService =
    services.find((s) => s.id === initialServiceId) ?? null;

  const [step, setStep] = useState<Step>(initialService ? "date" : "service");
  const [service, setService] = useState<Service | null>(initialService);
  const [date, setDate] = useState<string | null>(null);
  const [slotState, setSlotState] = useState<SlotState>({ kind: "idle" });
  const [slot, setSlot] = useState<Slot | null>(null);

  const [form, setForm] = useState({ name: "", email: "", phone: "", notes: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  const loadSlots = useCallback(async (dateISO: string) => {
    setSlotState({ kind: "loading" });
    try {
      const res = await fetch(`/api/availability?date=${dateISO}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Request failed");
      if (data.closed) {
        setSlotState({ kind: "closed" });
      } else {
        setSlotState({ kind: "loaded", slots: data.slots as Slot[] });
      }
    } catch {
      setSlotState({
        kind: "error",
        message: "Couldn't load open hours. Please try again.",
      });
    }
  }, []);

  function chooseService(s: Service) {
    setService(s);
    setStep("date");
  }

  function chooseDate(dateISO: string) {
    setDate(dateISO);
    setSlot(null);
    setStep("time");
    void loadSlots(dateISO);
  }

  function chooseSlot(s: Slot) {
    setSlot(s);
    setStep("details");
  }

  function goToStep(target: Step) {
    // Only allow navigating to a step whose prerequisites are met.
    if (target === "date" && !service) return;
    if (target === "time" && !date) return;
    if (target === "details" && !slot) return;
    setStep(target);
  }

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
  const detailsValid = form.name.trim().length >= 2 && emailValid;

  async function submit() {
    if (!service || !slot || !detailsValid) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: service.id,
          start: slot.start,
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          notes: form.notes.trim(),
        }),
      });
      const data = await res.json();
      if (res.status === 409) {
        setSubmitError(
          "That hour was just taken. Let's pick another. Reopening the times now.",
        );
        setStep("time");
        if (date) void loadSlots(date);
        return;
      }
      if (!res.ok || !data.ok) {
        throw new Error(data?.error ?? "Booking failed");
      }
      setConfirmation({
        service: data.booking.service,
        price: data.booking.price,
        date: data.booking.date,
        label: data.booking.label,
        live: data.live,
        htmlLink: data.htmlLink,
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  const prettyDate = date
    ? DateTime.fromISO(date, { zone: config.timezone }).toFormat("ccc, LLL d")
    : null;

  if (confirmation) {
    return (
      <Confirmed
        confirmation={confirmation}
        name={form.name.trim()}
        businessName={businessName}
        instagram={instagram}
      />
    );
  }

  return (
    <div className="grid min-h-svh lg:grid-cols-[minmax(340px,420px)_1fr]">
      {/* Summary / brand rail */}
      <aside className="relative overflow-hidden bg-cacao text-milk">
        <AuraBlob
          style={{ width: 460, height: 460, top: "-10%", left: "-15%" }}
        />
        <div className="relative flex h-full flex-col justify-between p-7 sm:p-10 lg:sticky lg:top-0 lg:min-h-svh">
          <div>
            <Link
              href="/"
              className="font-display text-2xl text-milk transition-opacity hover:opacity-80"
            >
              {businessName}
            </Link>
            <h1
              className="display mt-8"
              style={{ fontSize: "clamp(2.2rem, 4vw, 3.2rem)" }}
            >
              Book <span className="italic text-blush">your hour.</span>
            </h1>

            <ol className="mt-10 space-y-1">
              {STEPS.map((s, i) => {
                const active = s.id === step;
                const value =
                  s.id === "service"
                    ? service?.name
                    : s.id === "date"
                      ? prettyDate ?? undefined
                      : s.id === "time"
                        ? slot?.label
                        : undefined;
                const done = Boolean(value) && !active;
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => goToStep(s.id)}
                      className={`flex w-full items-center gap-4 rounded-xl px-3 py-3 text-left transition-colors ${
                        active ? "bg-milk/10" : "hover:bg-milk/5"
                      }`}
                    >
                      <span
                        className={`grid size-7 shrink-0 place-items-center rounded-full border text-base ${
                          active
                            ? "border-blush bg-blush text-cacao"
                            : done
                              ? "border-blush/50 text-blush"
                              : "border-milk/25 text-milk/65"
                        }`}
                      >
                        {done ? "✓" : i + 1}
                      </span>
                      <span className="min-w-0">
                        <span
                          className={`block text-base font-medium ${
                            active ? "text-milk" : "text-milk/70"
                          }`}
                        >
                          {s.label}
                        </span>
                        {value && (
                          <span className="block truncate text-base text-blush/80">
                            {value}
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <p className="mt-10 max-w-xs text-base leading-relaxed text-milk/65">
            Every appointment is a full hour. You&apos;ll get a calendar invite
            the moment it&apos;s confirmed.
          </p>
        </div>
      </aside>

      {/* Step content */}
      <main id="main" className="bg-milk px-5 py-10 sm:px-10 sm:py-14 lg:px-16">
        <div key={step} className="step-in mx-auto max-w-xl">
          {step === "service" && (
            <StepShell
              eyebrow="Step one"
              title="What are we doing today?"
              subtitle="Pick a service. Every one is a relaxed sixty-minute sitting."
            >
              <div className="grid gap-3">
                {services.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => chooseService(s)}
                    className={`group flex items-center gap-4 rounded-2xl border p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cacao/5 ${
                      service?.id === s.id
                        ? "border-plum bg-milk-2"
                        : "border-ink/12 bg-white/40 hover:border-plum/40"
                    }`}
                  >
                    <Swatch color={s.swatch} size={40} />
                    <span className="flex-1">
                      <span className="flex items-baseline justify-between gap-3">
                        <span className="font-display text-xl text-ink">
                          {s.name}
                        </span>
                        <span className="font-display text-lg text-plum">
                          ${s.price}
                        </span>
                      </span>
                      <span className="mt-0.5 block text-base text-ink/70">
                        {s.tagline} · 60 min
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </StepShell>
          )}

          {step === "date" && (
            <StepShell
              eyebrow="Step two"
              title="Pick a day"
              subtitle="Closed Sundays and Mondays. Choose any open date below."
              onBack={() => setStep("service")}
            >
              <div className="rounded-2xl border border-ink/12 bg-white/50 p-5 sm:p-7">
                <Calendar
                  value={date}
                  onSelect={chooseDate}
                  timezone={config.timezone}
                  closedWeekdays={config.closedWeekdays}
                  maxAdvanceDays={config.maxAdvanceDays}
                />
              </div>
            </StepShell>
          )}

          {step === "time" && (
            <StepShell
              eyebrow="Step three"
              title={prettyDate ? `Open hours on ${prettyDate}` : "Pick a time"}
              subtitle="Each button starts a full hour with Stephie."
              onBack={() => setStep("date")}
            >
              <TimeStep
                state={slotState}
                selected={slot}
                onSelect={chooseSlot}
                onRetry={() => date && loadSlots(date)}
                onChangeDate={() => setStep("date")}
              />
            </StepShell>
          )}

          {step === "details" && service && slot && (
            <StepShell
              eyebrow="Last step"
              title="A few details"
              subtitle="So I know who's coming and can send your invite."
              onBack={() => setStep("time")}
            >
              <div className="mb-6 flex items-center gap-4 rounded-2xl bg-milk-2 p-4">
                <Swatch color={service.swatch} size={36} />
                <div className="flex-1 text-base">
                  <p className="font-display text-lg text-ink">{service.name}</p>
                  <p className="text-ink/70">
                    {prettyDate} · {slot.label} · ${service.price}
                  </p>
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void submit();
                }}
                className="grid gap-4"
              >
                <Field
                  label="Name"
                  value={form.name}
                  onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                  autoComplete="name"
                  required
                />
                <Field
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                  autoComplete="email"
                  required
                />
                <Field
                  label="Phone (optional)"
                  type="tel"
                  value={form.phone}
                  onChange={(v) => setForm((f) => ({ ...f, phone: v }))}
                  autoComplete="tel"
                />
                <label className="grid gap-1.5">
                  <span className="text-base font-medium text-ink/80">
                    Anything I should know? (optional)
                  </span>
                  <textarea
                    value={form.notes}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, notes: e.target.value }))
                    }
                    rows={3}
                    placeholder="Inspo, shape, length, allergies…"
                    className="resize-none rounded-xl border border-ink/15 bg-white/70 px-4 py-3 text-ink outline-none transition-colors placeholder:text-ink/70 focus:border-plum"
                  />
                </label>

                {submitError && (
                  <p className="rounded-xl bg-plum/10 px-4 py-3 text-base text-plum">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={!detailsValid || submitting}
                  className="btn-glaze mt-2 rounded-full bg-plum py-4 text-base font-semibold text-milk transition-colors hover:bg-plum-deep disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {submitting ? "Confirming…" : `Confirm booking · $${service.price}`}
                </button>
                <p className="text-center text-base text-ink/70">
                  No charge today. Payment is on the day, in the studio.
                </p>
              </form>
            </StepShell>
          )}
        </div>
      </main>
    </div>
  );
}

function StepShell({
  eyebrow,
  title,
  subtitle,
  onBack,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  onBack?: () => void;
  children: React.ReactNode;
}) {
  return (
    <div>
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-2 text-base text-ink/70 transition-colors hover:text-plum"
        >
          ← Back
        </button>
      )}
      <p className="eyebrow text-plum">{eyebrow}</p>
      <h2
        className="display mt-3 text-ink"
        style={{ fontSize: "clamp(1.9rem, 4vw, 2.75rem)" }}
      >
        {title}
      </h2>
      <p className="mt-3 text-ink/70">{subtitle}</p>
      <div className="mt-8">{children}</div>
    </div>
  );
}

function TimeStep({
  state,
  selected,
  onSelect,
  onRetry,
  onChangeDate,
}: {
  state: SlotState;
  selected: Slot | null;
  onSelect: (s: Slot) => void;
  onRetry: () => void;
  onChangeDate: () => void;
}) {
  if (state.kind === "loading") {
    return (
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-14 animate-pulse rounded-xl bg-ink/8"
            style={{ animationDelay: `${i * 80}ms` }}
          />
        ))}
      </div>
    );
  }

  if (state.kind === "error") {
    return (
      <EmptyNote>
        <p>{state.message}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 font-medium text-plum hover:underline"
        >
          Try again
        </button>
      </EmptyNote>
    );
  }

  if (state.kind === "closed") {
    return (
      <EmptyNote>
        <p>The studio is closed that day.</p>
        <button
          type="button"
          onClick={onChangeDate}
          className="mt-3 font-medium text-plum hover:underline"
        >
          Choose another date
        </button>
      </EmptyNote>
    );
  }

  if (state.kind === "loaded" && state.slots.length === 0) {
    return (
      <EmptyNote>
        <p>No open hours left on this day. Midweek usually has the most space.</p>
        <button
          type="button"
          onClick={onChangeDate}
          className="mt-3 font-medium text-plum hover:underline"
        >
          Try another date
        </button>
      </EmptyNote>
    );
  }

  if (state.kind === "loaded") {
    return (
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {state.slots.map((s) => {
          const isSelected = selected?.start === s.start;
          return (
            <button
              key={s.start}
              type="button"
              onClick={() => onSelect(s)}
              className={`rounded-xl border py-4 text-center font-medium transition-all hover:-translate-y-0.5 ${
                isSelected
                  ? "border-plum bg-plum text-milk shadow-lg shadow-plum/25"
                  : "border-ink/15 bg-white/50 text-ink hover:border-plum hover:text-plum"
              }`}
            >
              {s.label}
            </button>
          );
        })}
      </div>
    );
  }

  return null;
}

function EmptyNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-ink/20 bg-white/40 px-6 py-10 text-center text-ink/70">
      {children}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <label className="grid gap-1.5">
      <span className="text-base font-medium text-ink/80">{label}</span>
      <input
        type={type}
        value={value}
        required={required}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl border border-ink/15 bg-white/70 px-4 py-3 text-ink outline-none transition-colors placeholder:text-ink/70 focus:border-plum"
      />
    </label>
  );
}

function Confirmed({
  confirmation,
  name,
  businessName,
  instagram,
}: {
  confirmation: Confirmation;
  name: string;
  businessName: string;
  instagram: string;
}) {
  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-cacao px-5 py-16 text-milk">
      <AuraBlob style={{ width: 560, height: 560, top: "-10%", left: "50%", marginLeft: -280 }} />
      <div className="relative w-full max-w-lg text-center">
        <div className="mx-auto grid size-16 place-items-center rounded-full border border-blush/40 text-2xl text-blush">
          ✓
        </div>
        <p className="eyebrow mt-8 text-blush">You&apos;re booked</p>
        <h1
          className="display mt-4"
          style={{ fontSize: "clamp(2.4rem, 6vw, 3.75rem)" }}
        >
          See you soon
          {name ? (
            <>
              , <span className="italic text-blush">{name.split(" ")[0]}</span>
            </>
          ) : null}
          .
        </h1>

        <div className="mx-auto mt-10 max-w-sm rounded-2xl border border-milk/15 bg-milk/5 p-6 text-left">
          <Row label="Service" value={confirmation.service} />
          <Row label="When" value={`${confirmation.date} · ${confirmation.label}`} />
          <Row label="Length" value="1 hour" />
          <Row label="Price" value={`$${confirmation.price}, paid in studio`} />
        </div>

        <p className="mx-auto mt-8 max-w-sm text-base leading-relaxed text-milk/60">
          {confirmation.live
            ? "A calendar invite with the studio address is on its way to your inbox. Add it to your calendar so you don't miss it."
            : "Your hour is held. Once the studio's calendar is connected, invites with the address land in your inbox automatically."}
        </p>

        {confirmation.htmlLink && (
          <a
            href={confirmation.htmlLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glaze mt-6 inline-flex rounded-full bg-blush px-7 py-3 text-base font-semibold text-cacao hover:bg-blush-soft"
          >
            View in Google Calendar
          </a>
        )}

        <div className="mt-10 flex items-center justify-center gap-6 text-base">
          <Link href="/" className="text-milk/70 hover:text-blush">
            Back to {businessName}
          </Link>
          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-milk/70 hover:text-blush"
          >
            Say hi on Instagram
          </a>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-milk/10 py-2.5 last:border-0">
      <span className="text-base text-milk/65">{label}</span>
      <span className="text-right text-base font-medium text-milk">{value}</span>
    </div>
  );
}
