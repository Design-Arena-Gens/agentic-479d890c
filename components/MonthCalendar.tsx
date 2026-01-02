import { Fragment, useEffect } from "react";
import { buildMonthMatrix, formatFullDate } from "@/lib/date";
import { clsx } from "clsx";

interface MonthCalendarProps {
  currentDate: string;
  open: boolean;
  onClose: () => void;
  onSelect: (iso: string) => void;
}

const weekdayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const MonthCalendar = ({ currentDate, open, onClose, onSelect }: MonthCalendarProps) => {
  useEffect(() => {
    if (!open) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const weeks = buildMonthMatrix(currentDate);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-6">
      <div className="glass relative w-full max-w-xl rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
        <button
          onClick={onClose}
          className="absolute right-6 top-6 rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-wide text-slate-400 transition hover:bg-slate-700 hover:text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent"
        >
          Close
        </button>
        <header className="mb-6">
          <h2 className="text-lg font-semibold text-slate-100">Monthly Overview</h2>
          <p className="text-sm text-slate-400">{formatFullDate(currentDate)}</p>
        </header>
        <div className="grid grid-cols-7 gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          {weekdayLabels.map((label) => (
            <span key={label} className="text-center">
              {label}
            </span>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-7 gap-2">
          {weeks.map((week, index) => (
            <Fragment key={index}>
              {week.map((day) => (
                <button
                  key={day.iso}
                  onClick={() => {
                    onSelect(day.iso);
                    onClose();
                  }}
                  className={clsx(
                    "flex h-12 items-center justify-center rounded-2xl border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent",
                    day.isActive
                      ? "border-transparent bg-accent text-white shadow-soft"
                      : day.isToday
                        ? "border-accent/40 bg-accent/10 text-accent"
                        : day.isCurrentMonth
                          ? "border-slate-800 bg-slate-900/80 text-slate-200"
                          : "border-transparent text-slate-600 hover:text-slate-300"
                  )}
                >
                  {day.number}
                </button>
              ))}
            </Fragment>
          ))}
        </div>
        <footer className="mt-6 rounded-2xl bg-slate-900/70 px-4 py-3 text-xs text-slate-400">
          Tap a date to jump directly into that day&apos;s productivity thread.
        </footer>
      </div>
    </div>
  );
};
