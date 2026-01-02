import { FixedTodo, ProductivitySnapshot } from "@/lib/productivity";
import { formatFullDate } from "@/lib/date";

interface ProductivitySummaryProps {
  snapshot: ProductivitySnapshot | undefined;
}

const scoreGauge = (value: number) => {
  if (value >= 85) return { label: "Excellent", accent: "text-emerald-300" };
  if (value >= 70) return { label: "Steady", accent: "text-sky-300" };
  if (value >= 55) return { label: "Watchful", accent: "text-amber-300" };
  return { label: "Recharge", accent: "text-rose-300" };
};

const tallyFixed = (items: FixedTodo[]) => {
  const done = items.filter((item) => item.status === "done").length;
  const skipped = items.filter((item) => item.status === "skipped").length;
  const pending = items.length - done - skipped;
  return { done, skipped, pending };
};

export const ProductivitySummary = ({ snapshot }: ProductivitySummaryProps) => {
  if (!snapshot) {
    return (
      <section className="glass rounded-3xl p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
          Productivity Summary
        </h2>
        <p className="mt-4 text-sm text-slate-400">
          No metrics logged for this day yet. Make space, breathe, and capture
          your flow when ready.
        </p>
      </section>
    );
  }

  const gauge = scoreGauge(snapshot.focusScore);
  const tallies = tallyFixed(snapshot.fixedTodos);
  const totalTodos =
    snapshot.customTodos.length +
    snapshot.fixedTodos.filter((todo) => todo.status !== "skipped").length;
  const completedTodos =
    snapshot.customTodos.filter((todo) => todo.completed).length +
    snapshot.fixedTodos.filter((todo) => todo.status === "done").length;
  const completionRate = totalTodos === 0 ? 0 : Math.round((completedTodos / totalTodos) * 100);

  return (
    <section className="glass rounded-3xl p-6">
      <header className="flex flex-col gap-1">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
          Productivity Summary
        </h2>
        <p className="text-sm text-slate-400">{formatFullDate(snapshot.date)}</p>
      </header>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl bg-slate-900/80 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-400">Focus</p>
          <p className="mt-2 text-3xl font-semibold text-slate-100">
            {snapshot.focusScore}
          </p>
          <p className={`text-xs font-semibold uppercase tracking-wide ${gauge.accent}`}>
            {gauge.label}
          </p>
        </div>
        <div className="rounded-2xl bg-slate-900/80 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-400">Completion</p>
          <p className="mt-2 text-3xl font-semibold text-slate-100">
            {completionRate}
            <span className="text-base text-slate-400"> %</span>
          </p>
          <p className="text-xs uppercase tracking-wide text-slate-400">
            {completedTodos} of {totalTodos} items
          </p>
        </div>
        <div className="rounded-2xl bg-slate-900/80 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-400">
            Ritual Momentum
          </p>
          <p className="mt-2 text-3xl font-semibold text-slate-100">
            {tallies.done}
            <span className="text-base text-slate-400"> done</span>
          </p>
          <p className="text-xs uppercase tracking-wide text-slate-400">
            {tallies.pending} pending • {tallies.skipped} skipped
          </p>
        </div>
        <div className="rounded-2xl bg-slate-900/80 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-400">Sleep & Recovery</p>
          <p className="mt-2 text-3xl font-semibold text-slate-100">
            {snapshot.sleepScore}
          </p>
          <p className="text-xs uppercase tracking-wide text-slate-400">
            Heart rate {snapshot.restingHeartRate} bpm
          </p>
        </div>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-slate-900/80 p-4">
          <h3 className="text-xs uppercase tracking-wide text-slate-400">Highlights</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {snapshot.highlights.map((item, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-slate-900/80 p-4">
          <h3 className="text-xs uppercase tracking-wide text-slate-400">Reflection</h3>
          <p className="mt-3 text-sm text-slate-300">{snapshot.reflection}</p>
        </div>
      </div>
    </section>
  );
};
