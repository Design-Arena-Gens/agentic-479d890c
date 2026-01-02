import { clsx } from "clsx";
import { buildMiniWeek } from "@/lib/date";

interface WeekStripProps {
  selectedDate: string;
  onSelect: (iso: string) => void;
}

export const WeekStrip = ({ selectedDate, onSelect }: WeekStripProps) => {
  const days = buildMiniWeek(selectedDate);

  return (
    <div className="flex items-center gap-3">
      {days.map((day) => (
        <button
          key={day.iso}
          onClick={() => onSelect(day.iso)}
          className={clsx(
            "flex flex-col items-center justify-center rounded-2xl px-4 py-3 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent",
            day.isCurrent
              ? "bg-accent text-white shadow-soft"
              : "glass hover:bg-slate-800/60"
          )}
        >
          <span className="text-xs uppercase tracking-wide text-slate-300">
            {day.label}
          </span>
          <span
            className={clsx(
              "text-lg font-semibold",
              day.isToday && !day.isCurrent ? "text-accent" : ""
            )}
          >
            {day.dateLabel}
          </span>
        </button>
      ))}
    </div>
  );
};
