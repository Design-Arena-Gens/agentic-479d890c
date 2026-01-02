import { formatFullDate } from "@/lib/date";

interface DashboardHeaderProps {
  selectedDate: string;
  onOpenCalendar: () => void;
}

export const DashboardHeader = ({
  selectedDate,
  onOpenCalendar
}: DashboardHeaderProps) => {
  return (
    <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.3rem] text-slate-500">
          FlowState Dashboard
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-white">Daily Practice Lens</h1>
        <p className="text-sm text-slate-400">{formatFullDate(selectedDate)}</p>
      </div>
      <div className="flex items-center gap-3 self-end lg:self-auto">
        <button className="glass rounded-full px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent">
          Export
        </button>
        <button
          onClick={onOpenCalendar}
          className="glass flex h-11 w-11 items-center justify-center rounded-2xl text-slate-200 transition hover:bg-slate-800/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent"
          aria-label="Open month calendar"
        >
          <span className="flex flex-col gap-1">
            <span className="block h-[2px] w-6 rounded-full bg-slate-100" />
            <span className="block h-[2px] w-6 rounded-full bg-slate-100" />
            <span className="block h-[2px] w-6 rounded-full bg-slate-100" />
          </span>
        </button>
      </div>
    </header>
  );
};
