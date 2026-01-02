import { formatShortDate, shiftIsoByDays } from "@/lib/date";
import { getSnapshotForDate } from "@/lib/productivity";

interface SamadhiCardProps {
  selectedDate: string;
}

export const SamadhiCard = ({ selectedDate }: SamadhiCardProps) => {
  const previousIso = shiftIsoByDays(selectedDate, -1);
  const snapshot = getSnapshotForDate(previousIso);

  return (
    <section className="glass rounded-3xl p-6">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
            Previous Day Samadhi
          </h2>
          <p className="text-sm text-slate-400">{formatShortDate(previousIso)}</p>
        </div>
        <span className="rounded-full bg-accent/20 px-3 py-1 text-sm font-semibold text-accent">
          {snapshot ? `${snapshot.samadhiMinutes} min` : "No data"}
        </span>
      </header>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-slate-900/60 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-400">
            Resting Heart Rate
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-100">
            {snapshot ? `${snapshot.restingHeartRate} bpm` : "—"}
          </p>
        </div>
        <div className="rounded-2xl bg-slate-900/60 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-400">Energy</p>
          <p className="mt-2 text-2xl font-semibold text-slate-100">
            {snapshot ? snapshot.energyLevel : "—"}/10
          </p>
        </div>
        <div className="rounded-2xl bg-slate-900/60 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-400">
            Focus Score
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-100">
            {snapshot ? snapshot.focusScore : "—"}
          </p>
        </div>
        <div className="rounded-2xl bg-slate-900/60 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-400">
            Sleep Score
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-100">
            {snapshot ? snapshot.sleepScore : "—"}
          </p>
        </div>
      </div>
      <footer className="mt-6 rounded-2xl bg-slate-900/70 p-4">
        <p className="text-sm text-slate-300">
          {snapshot
            ? snapshot.progressQuote
            : "Awaiting data. Keep observing your practice."}
        </p>
      </footer>
    </section>
  );
};
