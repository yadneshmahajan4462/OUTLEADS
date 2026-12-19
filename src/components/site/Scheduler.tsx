import {
  addDays,
  addMonths,
  endOfMonth,
  format,
  getDay,
  isBefore,
  isSameDay,
  isWeekend,
  startOfDay,
  startOfMonth,
} from "date-fns";
import { ChevronLeft, ChevronRight, Clock, Globe, Video } from "lucide-react";
import { useMemo, useState } from "react";

import { cn } from "@/lib/utils";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const SLOTS = ["9:00 am", "9:30 am", "10:00 am", "11:00 am", "1:00 pm", "2:30 pm", "3:00 pm", "4:30 pm"];

/** Mock 15-minute call picker. Nothing is sent anywhere; it only reports the chosen time. */
export function Scheduler({ onConfirm }: { onConfirm: () => void }) {
  // Rendered only in the browser after the form is sent, so reading the clock here is safe.
  const [today] = useState(() => startOfDay(new Date()));
  const [timeZone] = useState(() => Intl.DateTimeFormat().resolvedOptions().timeZone);
  const [month, setMonth] = useState(() => startOfMonth(addDays(today, 1)));
  const [date, setDate] = useState<Date | null>(null);
  const [slot, setSlot] = useState<string | null>(null);

  const firstMonth = startOfMonth(addDays(today, 1));
  const lastMonth = addMonths(firstMonth, 2);

  const cells = useMemo(() => {
    const blanks: (Date | null)[] = Array.from({ length: getDay(month) }, () => null);
    const days = Array.from({ length: endOfMonth(month).getDate() }, (_, i) => addDays(month, i));
    return [...blanks, ...days];
  }, [month]);

  const isOpen = (d: Date) => !isWeekend(d) && !isBefore(d, addDays(today, 1));

  return (
    <div className="rounded-md border bg-card">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b p-5 text-sm text-muted-foreground sm:px-7">
        <span className="inline-flex items-center gap-2">
          <Clock className="size-4" /> 15 minutes
        </span>
        <span className="inline-flex items-center gap-2">
          <Video className="size-4" /> Google Meet
        </span>
        <span className="inline-flex items-center gap-2">
          <Globe className="size-4" /> {timeZone.replace(/_/g, " ")}
        </span>
      </div>
      <div className="grid md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="p-5 sm:p-7">
          <div className="flex items-center justify-between">
            <p className="text-lg font-semibold text-heading">{format(month, "MMMM yyyy")}</p>
            <div className="flex gap-1">
              <button
                type="button"
                aria-label="Previous month"
                disabled={isSameDay(month, firstMonth)}
                onClick={() => setMonth((m) => addMonths(m, -1))}
                className="inline-flex size-9 items-center justify-center rounded-md border text-heading disabled:opacity-30"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                aria-label="Next month"
                disabled={isSameDay(month, lastMonth)}
                onClick={() => setMonth((m) => addMonths(m, 1))}
                className="inline-flex size-9 items-center justify-center rounded-md border text-heading disabled:opacity-30"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-7 gap-1 text-center">
            {WEEKDAYS.map((d) => (
              <span key={d} className="eyebrow py-2 text-muted-foreground">
                {d}
              </span>
            ))}
            {cells.map((d, i) =>
              d ? (
                <button
                  key={d.toISOString()}
                  type="button"
                  disabled={!isOpen(d)}
                  aria-label={format(d, "EEEE, MMMM d")}
                  aria-pressed={date ? isSameDay(d, date) : false}
                  onClick={() => {
                    setDate(d);
                    setSlot(null);
                  }}
                  className={cn(
                    "aspect-square rounded-md text-base font-medium transition-colors",
                    isOpen(d)
                      ? "bg-accent text-heading hover:bg-primary hover:text-primary-foreground"
                      : "text-muted-foreground/40",
                    date && isSameDay(d, date) && "bg-primary text-primary-foreground",
                  )}
                >
                  {d.getDate()}
                </button>
              ) : (
                <span key={`blank-${i}`} />
              ),
            )}
          </div>
        </div>
        <div className="border-t p-5 sm:p-7 md:border-l md:border-t-0">
          <p className="text-lg font-semibold text-heading">
            {date ? format(date, "EEEE, MMMM d") : "Pick a date"}
          </p>
          {date ? (
            <div className="mt-5 grid grid-cols-2 gap-2 md:grid-cols-1">
              {SLOTS.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={slot === s}
                  onClick={() => setSlot(s)}
                  className={cn(
                    "rounded-md border py-3 text-base font-semibold text-heading transition-colors hover:border-primary",
                    slot === s && "border-primary bg-primary text-primary-foreground",
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-muted-foreground">Times appear once you choose a day.</p>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-4 border-t p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <p className="text-muted-foreground">
          {date && slot ? `${format(date, "EEE, MMM d")} at ${slot}` : "Choose a date and a time."}
        </p>
        <button
          type="button"
          disabled={!date || !slot}
          onClick={onConfirm}
          className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-4 text-sm font-bold uppercase tracking-wide text-primary-foreground transition-[filter] hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
}
