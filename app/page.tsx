/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useMemo, useState } from "react";
import { formatISO } from "date-fns";
import { WeekStrip } from "@/components/WeekStrip";
import { SamadhiCard } from "@/components/SamadhiCard";
import { FixedTodoList } from "@/components/FixedTodoList";
import { CustomTodoList } from "@/components/CustomTodoList";
import { ProductivitySummary } from "@/components/ProductivitySummary";
import { MonthCalendar } from "@/components/MonthCalendar";
import { DashboardHeader } from "@/components/DashboardHeader";
import {
  CustomTodo,
  FixedTodo,
  ProductivitySnapshot,
  baseFixedTodos,
  getSnapshotForDate,
  productivityData
} from "@/lib/productivity";

const todayIso = formatISO(new Date(), { representation: "date" });
const fallbackSnapshot =
  getSnapshotForDate(todayIso) ?? productivityData[productivityData.length - 1];

const buildCustomTodoState = () => {
  const state: Record<string, CustomTodo[]> = {};
  productivityData.forEach((snapshot) => {
    state[snapshot.date] = snapshot.customTodos.map((todo) => ({ ...todo }));
  });
  return state;
};

const ensureDateEntry = (
  state: Record<string, CustomTodo[]>,
  date: string,
  snapshot?: ProductivitySnapshot
) => {
  if (!state[date]) {
    state[date] = snapshot ? snapshot.customTodos.map((todo) => ({ ...todo })) : [];
  }
};

export default function HomePage() {
  const [selectedDate, setSelectedDate] = useState(fallbackSnapshot.date);
  const [customTodos, setCustomTodos] = useState<Record<string, CustomTodo[]>>(
    buildCustomTodoState()
  );
  const [calendarOpen, setCalendarOpen] = useState(false);

  const snapshot = useMemo(() => getSnapshotForDate(selectedDate), [selectedDate]);
  const activeCustomTodos = customTodos[selectedDate] ?? snapshot?.customTodos ?? [];
  const fixedTodos: FixedTodo[] = snapshot?.fixedTodos ?? baseFixedTodos;

  const syncStateForDate = (date: string) => {
    setCustomTodos((current) => {
      const next = { ...current };
      ensureDateEntry(next, date, getSnapshotForDate(date));
      return next;
    });
  };

  const handleSelectDate = (iso: string) => {
    syncStateForDate(iso);
    setSelectedDate(iso);
  };

  const handleToggleTodo = (taskId: string) => {
    setCustomTodos((current) => {
      const next = { ...current };
      ensureDateEntry(next, selectedDate, snapshot);
      next[selectedDate] = next[selectedDate].map((todo) =>
        todo.id === taskId ? { ...todo, completed: !todo.completed } : todo
      );
      return next;
    });
  };

  const handleAddTodo = (title: string) => {
    const id = `${selectedDate}-${Math.random().toString(36).slice(2, 8)}`;
    const newTodo: CustomTodo = { id, title, completed: false };

    setCustomTodos((current) => {
      const next = { ...current };
      ensureDateEntry(next, selectedDate, snapshot);
      next[selectedDate] = [newTodo, ...next[selectedDate]];
      return next;
    });
  };

  const handleRemoveTodo = (taskId: string) => {
    setCustomTodos((current) => {
      const next = { ...current };
      ensureDateEntry(next, selectedDate, snapshot);
      next[selectedDate] = next[selectedDate].filter((todo) => todo.id !== taskId);
      return next;
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 pb-16">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 pt-10 sm:px-8 lg:px-12">
        <DashboardHeader
          selectedDate={selectedDate}
          onOpenCalendar={() => setCalendarOpen(true)}
        />

        <WeekStrip
          selectedDate={selectedDate}
          onSelect={handleSelectDate}
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <SamadhiCard selectedDate={selectedDate} />
          <FixedTodoList items={fixedTodos} />
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
          <CustomTodoList
            selectedDate={selectedDate}
            todos={activeCustomTodos}
            onToggle={handleToggleTodo}
            onAdd={handleAddTodo}
            onRemove={handleRemoveTodo}
          />
          <ProductivitySummary snapshot={snapshot} />
        </div>
      </div>

      <MonthCalendar
        currentDate={selectedDate}
        open={calendarOpen}
        onClose={() => setCalendarOpen(false)}
        onSelect={handleSelectDate}
      />
    </main>
  );
}
