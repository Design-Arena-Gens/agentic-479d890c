import { useState } from "react";
import { CustomTodo } from "@/lib/productivity";
import { formatShortDate } from "@/lib/date";

interface CustomTodoListProps {
  selectedDate: string;
  todos: CustomTodo[];
  onToggle: (taskId: string) => void;
  onAdd: (title: string) => void;
  onRemove: (taskId: string) => void;
}

export const CustomTodoList = ({
  selectedDate,
  todos,
  onToggle,
  onAdd,
  onRemove
}: CustomTodoListProps) => {
  const [draft, setDraft] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = draft.trim();
    if (!value) return;
    onAdd(value);
    setDraft("");
  };

  return (
    <section className="glass rounded-3xl p-6">
      <header className="mb-5 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
            Flow Tasks
          </h2>
          <p className="text-sm text-slate-400">
            Intentional commitments for {formatShortDate(selectedDate)}
          </p>
        </div>
        <div className="text-xs uppercase tracking-wide text-slate-400">
          {todos.filter((todo) => todo.completed).length} complete
        </div>
      </header>
      <form onSubmit={handleSubmit} className="flex gap-3">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Add a new focus task…"
          className="glass flex-1 rounded-2xl border border-slate-800/60 bg-slate-900/80 px-4 py-3 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring focus:ring-accent/40"
        />
        <button
          type="submit"
          className="rounded-2xl bg-accent px-4 py-3 text-sm font-semibold text-white transition hover:bg-accent-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent"
        >
          Add
        </button>
      </form>
      <ul className="mt-5 space-y-3">
        {todos.map((todo) => (
          <li key={todo.id} className="flex items-center gap-3">
            <button
              onClick={() => onToggle(todo.id)}
              className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-sm font-semibold text-slate-200 transition hover:border-accent hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent"
            >
              {todo.completed ? "✓" : ""}
            </button>
            <div className="flex flex-1 items-center justify-between rounded-2xl bg-slate-900/70 px-4 py-3">
              <span
                className={`text-sm ${
                  todo.completed ? "text-slate-500 line-through" : "text-slate-100"
                }`}
              >
                {todo.title}
              </span>
              <button
                onClick={() => onRemove(todo.id)}
                className="rounded-full px-3 py-1 text-xs uppercase tracking-wide text-slate-400 transition hover:bg-slate-800 hover:text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-rose-400"
              >
                Remove
              </button>
            </div>
          </li>
        ))}
        {todos.length === 0 && (
          <li className="rounded-2xl bg-slate-900/70 px-4 py-5 text-sm text-slate-400">
            Map your focus sprints for the day.
          </li>
        )}
      </ul>
    </section>
  );
};
