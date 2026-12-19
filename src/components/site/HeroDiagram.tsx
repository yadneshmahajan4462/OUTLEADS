import { CalendarCheck, Video } from "lucide-react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const ROWS = ["9 am", "11 am", "1 pm", "3 pm"];
// Which cells of the week show a booked meeting (day index, row index). Illustration only.
const BOOKED = new Set(["0-1", "1-0", "1-3", "2-2", "3-0", "3-1", "4-2"]);

/** A simple picture of a week filling up with meetings. Decorative, no real data. */
export function HeroDiagram() {
  return (
    <div aria-hidden className="rounded-md border bg-card p-5 sm:p-7">
      <div className="flex items-center justify-between">
        <p className="eyebrow text-muted-foreground">Your calendar</p>
        <span className="eyebrow inline-flex items-center gap-2 text-highlight">
          <span className="size-1.5 rounded-full bg-highlight" />
          Qualified meeting
        </span>
      </div>
      <div className="mt-6 grid grid-cols-[auto_repeat(5,minmax(0,1fr))] gap-1.5 sm:gap-2">
        <span />
        {DAYS.map((d) => (
          <span key={d} className="eyebrow pb-1 text-center text-muted-foreground">
            {d}
          </span>
        ))}
        {ROWS.map((row, r) => (
          <div key={row} className="contents">
            <span className="pr-2 text-right text-xs leading-[3.25rem] text-muted-foreground sm:leading-[4rem]">
              {row}
            </span>
            {DAYS.map((d, c) => {
              const booked = BOOKED.has(`${c}-${r}`);
              return (
                <div
                  key={d}
                  className={
                    booked
                      ? "flex h-13 items-center justify-center rounded-sm border border-highlight/60 bg-highlight/15 text-highlight sm:h-16"
                      : "h-13 rounded-sm border border-dashed sm:h-16"
                  }
                >
                  {booked && <Video className="size-4" />}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-3 border-t pt-5 text-sm text-muted-foreground">
        <CalendarCheck className="size-4 shrink-0 text-highlight" />
        Booked straight into your calendar
      </div>
    </div>
  );
}
