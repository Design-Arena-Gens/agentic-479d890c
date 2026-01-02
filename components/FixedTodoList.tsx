import { FixedTodo } from "@/lib/productivity";
import { clsx } from "clsx";

interface FixedTodoListProps {
  items: FixedTodo[];
}

const statusStyles: Record<FixedTodo["status"], string> = {
  done: "bg-emerald-500/10 text-emerald-300 border border-emerald-500/40",
  pending: "bg-amber-500/10 text-amber-300 border border-amber-500/40",
  skipped: "bg-rose-500/10 text-rose-300 border border-rose-500/40"
};

export const FixedTodoList = ({ items }: FixedTodoListProps) => {
  return (
    <section className="glass rounded-3xl p-6">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
            Ritual Checklist
          </h2>
          <p className="text-sm text-slate-400">
            Fixed anchors that shape your day.
          </p>
        </div>
        <div className="rounded-full bg-slate-900/70 px-3 py-1 text-xs uppercase tracking-wide text-slate-400">
          {items.filter((item) => item.status === "done").length} / {items.length} done
        </div>
      </header>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span
                className={clsx(
                  "flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold uppercase",
                  item.status === "done"
                    ? "bg-emerald-500/20 text-emerald-200"
                    : item.status === "pending"
                      ? "bg-amber-500/20 text-amber-200"
                      : "bg-rose-500/20 text-rose-200"
                )}
              >
                {item.status === "done" ? "✓" : item.status === "pending" ? "…" : "✕"}
              </span>
              <div>
                <p className="text-base font-medium text-slate-100">{item.title}</p>
                <p className="text-xs uppercase tracking-wide text-slate-400">
                  {item.status === "done"
                    ? "Complete"
                    : item.status === "pending"
                      ? "In progress"
                      : "Skipped"}
                </p>
              </div>
            </div>
            <span
              className={clsx(
                "rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide",
                statusStyles[item.status]
              )}
            >
              {item.status}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};
