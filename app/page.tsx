"use client";

import { useEffect, useState, useCallback } from "react";
import type { Todo } from "@/db/schema";
import Sidebar, { type Filter } from "@/components/sidebar";
import TodoList from "@/components/todo-list";
import AddTodoForm from "@/components/add-todo-form";

function isToday(d: string | Date | null) {
  if (!d) return false;
  const date = new Date(d);
  const now = new Date();
  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  );
}

function applyFilter(todos: Todo[], filter: Filter): Todo[] {
  switch (filter) {
    case "today":     return todos.filter((t) => t.status === "todo" && isToday(t.createdAt));
    case "upcoming":  return todos.filter((t) => t.status === "todo" && !isToday(t.createdAt));
    case "completed": return todos.filter((t) => t.status === "done");
    default:          return todos;
  }
}

const FILTER_LABELS: Record<Filter, string> = {
  all: "전체",
  today: "오늘",
  upcoming: "예정",
  completed: "완료",
};

const FILTER_DESC: Record<Filter, string> = {
  all: "모든 할 일",
  today: "오늘 처리할 항목",
  upcoming: "아직 시작 전인 항목",
  completed: "완료한 항목",
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await fetch("/api/todos");
    if (!res.ok) { setError("할 일을 불러오지 못했어요."); return; }
    setTodos(await res.json());
  }, []);

  useEffect(() => { load(); }, [load]);

  async function handleAdd(title: string) {
    const res = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    if (!res.ok) { setError("추가에 실패했어요."); return; }
    const created: Todo = await res.json();
    setTodos((prev) => [...prev, created]);
  }

  async function handleToggle(id: string, done: boolean) {
    const res = await fetch(`/api/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: done ? "done" : "todo" }),
    });
    if (!res.ok) { setError("업데이트에 실패했어요."); return; }
    const updated: Todo = await res.json();
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }

  async function handleRename(id: string, title: string) {
    const res = await fetch(`/api/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    if (!res.ok) { setError("수정에 실패했어요."); return; }
    const updated: Todo = await res.json();
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/todos/${id}`, { method: "DELETE" });
    if (!res.ok) { setError("삭제에 실패했어요."); return; }
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  async function handleReorder(ids: string[]) {
    setTodos((prev) => {
      const map = new Map(prev.map((t) => [t.id, t]));
      return ids.map((id, i) => ({ ...map.get(id)!, sortOrder: i }));
    });
    await fetch("/api/todos/reorder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids }),
    });
  }

  const counts = {
    all: todos.length,
    today: todos.filter((t) => t.status === "todo" && isToday(t.createdAt)).length,
    upcoming: todos.filter((t) => t.status === "todo" && !isToday(t.createdAt)).length,
    completed: todos.filter((t) => t.status === "done").length,
  };

  const visible = applyFilter(todos, filter);
  const activeCount = visible.filter((t) => t.status === "todo").length;
  const doneCount = visible.filter((t) => t.status === "done").length;
  const total = activeCount + doneCount;
  const progressPct = total === 0 ? 0 : Math.round((doneCount / total) * 100);

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: "#F2F4F6" }}>
      {/* Sidebar panel */}
      <div
        className="h-screen sticky top-0 flex flex-col"
        style={{
          width: "220px",
          backgroundColor: "#FFFFFF",
          borderRight: "1px solid #E5E8EB",
        }}
      >
        <Sidebar active={filter} onChange={setFilter} counts={counts} />
      </div>

      {/* Main content */}
      <main className="flex-1 min-w-0 px-10 py-10 max-w-2xl">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "#B0B8C1" }}>
            {FILTER_DESC[filter]}
          </p>
          <h1 className="text-3xl font-bold tracking-tight" style={{ color: "#191F28" }}>
            {FILTER_LABELS[filter]}
          </h1>

          {/* Progress */}
          {total > 0 && (
            <div className="mt-5 flex items-center gap-4">
              <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ backgroundColor: "#E5E8EB" }}>
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${progressPct}%`,
                    background: progressPct === 100
                      ? "linear-gradient(90deg, #00C471, #00B862)"
                      : "linear-gradient(90deg, #3182F6, #1B6EF3)",
                  }}
                />
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-sm font-bold tabular-nums" style={{ color: "#191F28" }}>{doneCount}</span>
                <span className="text-sm" style={{ color: "#B0B8C1" }}>/</span>
                <span className="text-sm tabular-nums" style={{ color: "#8B95A1" }}>{total}</span>
                {progressPct === 100 && (
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full ml-1" style={{ backgroundColor: "#E6FAF2", color: "#00B862" }}>
                    완료!
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Error */}
        {error && (
          <div
            className="mb-4 rounded-xl px-4 py-3 text-sm font-medium flex items-center justify-between"
            style={{ backgroundColor: "#FFF0F2", color: "#F04452", border: "1px solid #FFD6DA" }}
          >
            <span>{error}</span>
            <button onClick={() => setError(null)} style={{ color: "#F04452", opacity: 0.6 }}>✕</button>
          </div>
        )}

        {/* Add form */}
        <div className="mb-4">
          <AddTodoForm onAdd={handleAdd} />
        </div>

        {/* Todo list */}
        <TodoList
          todos={visible}
          onToggle={handleToggle}
          onRename={handleRename}
          onDelete={handleDelete}
          onReorder={handleReorder}
        />
      </main>
    </div>
  );
}
