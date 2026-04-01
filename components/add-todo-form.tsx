"use client";

import { useState } from "react";

type Props = { onAdd: (title: string) => Promise<void> };

export default function AddTodoForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);

  async function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key !== "Enter") return;
    const trimmed = title.trim();
    if (!trimmed) return;
    setLoading(true);
    await onAdd(trimmed);
    setTitle("");
    setLoading(false);
  }

  return (
    <div
      className="flex items-center gap-3 rounded-2xl px-4 py-3.5 transition-all duration-200"
      style={{
        backgroundColor: "#FFFFFF",
        border: focused ? "1.5px solid #3182F6" : "1.5px solid #F2F4F6",
        boxShadow: focused ? "0 0 0 3px rgba(49,130,246,0.1)" : "none",
      }}
    >
      {/* Plus icon */}
      <div
        className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-200"
        style={{
          backgroundColor: focused || title ? "#3182F6" : "#E5E8EB",
        }}
      >
        <svg width="10" height="10" fill="none" viewBox="0 0 10 10">
          <path d="M5 2v6M2 5h6" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </div>

      <input
        type="text"
        placeholder="할 일 추가하기"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        disabled={loading}
        className="flex-1 bg-transparent text-sm font-medium outline-none"
        style={{
          color: "#191F28",
          caretColor: "#3182F6",
        }}
      />

      {title.trim() && (
        <kbd
          className="shrink-0 text-[11px] font-medium px-2 py-1 rounded-lg"
          style={{ backgroundColor: "#EBF3FF", color: "#3182F6" }}
        >
          Enter ↵
        </kbd>
      )}
    </div>
  );
}
