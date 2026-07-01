"use client";

import { useState } from "react";
import { DateTime } from "luxon";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

export function Calendar({
  value,
  onSelect,
  timezone,
  closedWeekdays,
  maxAdvanceDays,
}: {
  value: string | null;
  onSelect: (dateISO: string) => void;
  timezone: string;
  closedWeekdays: number[];
  maxAdvanceDays: number;
}) {
  const today = DateTime.now().setZone(timezone).startOf("day");
  const maxDate = today.plus({ days: maxAdvanceDays });

  const [cursor, setCursor] = useState(() =>
    (value ? DateTime.fromISO(value, { zone: timezone }) : today).startOf("month"),
  );

  const startPad = cursor.weekday % 7; // 0 = Sunday
  const daysInMonth = cursor.daysInMonth ?? 30;

  const canPrev = cursor > today.startOf("month");
  const canNext = cursor < maxDate.startOf("month");

  const cells: (DateTime | null)[] = [
    ...Array.from({ length: startPad }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => cursor.set({ day: i + 1 })),
  ];

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <p className="font-display text-xl text-ink">
          {cursor.toFormat("LLLL yyyy")}
        </p>
        <div className="flex gap-2">
          <NavButton
            label="Previous month"
            disabled={!canPrev}
            onClick={() => canPrev && setCursor(cursor.minus({ months: 1 }))}
          >
            ←
          </NavButton>
          <NavButton
            label="Next month"
            disabled={!canNext}
            onClick={() => canNext && setCursor(cursor.plus({ months: 1 }))}
          >
            →
          </NavButton>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS.map((d, i) => (
          <div key={i} className="pb-2 text-base font-medium text-mist">
            {d}
          </div>
        ))}

        {cells.map((day, i) => {
          if (!day) return <div key={i} />;
          const iso = day.toISODate()!;
          const isPast = day < today;
          const isFuture = day > maxDate;
          const isClosed = closedWeekdays.includes(day.weekday % 7);
          const disabled = isPast || isFuture || isClosed;
          const isToday = day.hasSame(today, "day");
          const isSelected = value === iso;

          return (
            <button
              key={i}
              type="button"
              disabled={disabled}
              aria-pressed={isSelected}
              onClick={() => onSelect(iso)}
              className={[
                "relative mx-auto flex size-10 items-center justify-center rounded-full text-base transition-all",
                isSelected
                  ? "bg-plum font-semibold text-milk shadow-lg shadow-plum/30"
                  : disabled
                    ? "cursor-not-allowed text-ink/20"
                    : "text-ink hover:bg-plum/10 hover:text-plum",
                isToday && !isSelected ? "ring-1 ring-plum/40" : "",
              ].join(" ")}
            >
              {day.day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function NavButton({
  children,
  label,
  disabled,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-9 place-items-center rounded-full border border-ink/12 text-ink transition-colors hover:border-plum hover:text-plum disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-ink/12 disabled:hover:text-ink"
    >
      {children}
    </button>
  );
}
