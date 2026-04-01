"use client";

import { useState, useRef, useEffect } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Todo } from "@/db/schema";

type Props = {
  todo: Todo;
  onToggle: (id: string, done: boolean) => Promise<void>;
  onRename: (id: string, title: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
};

const PRIORITY_BADGE: Record<string, { label: string; bg: string; color: string }> = {
  medium: { label: "중간", bg: "#FFF4E6", color: "#F59E0B" },
  low:    { label: "낮음", bg: "#EFF6FF", color: "#3B82F6" },
  none:   { label: "",     bg: "",        color: "" },
};

export default function TodoItem({ todo, onToggle, onRename, onDelete }: Props) {
  const done = todo.status === "done";
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);
  const [hovered, setHovered] = useState(false);
  const [deleteHovered, setDeleteHovered] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: todo.id });

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  async function commitEdit() {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== todo.title) await onRename(todo.id, trimmed);
    else setDraft(todo.title);
    setEditing(false);
  }

  const badge = PRIORITY_BADGE[todo.priority];

  const cardStyle: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    backgroundColor: isDragging ? "#F0F7FF" : "#FFFFFF",
    border: isDragging
      ? "1.5px solid #3182F6"
      : hovered && !done
      ? "1.5px solid #D6E4FF"
      : "1.5px solid #F2F4F6",
    boxShadow: isDragging
      ? "0 8px 24px rgba(49,130,246,0.15)"
      : hovered && !done
      ? "0 2px 12px rgba(0,0,0,0.07)"
      : "none",
    opacity: done ? 0.55 : 1,
    borderRadius: "16px",
    padding: "12px 14px",
    marginBottom: "8px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
  };

  return (
    <div
      ref={setNodeRef}
      style={cardStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Drag handle */}
      <button
        {...attributes}
        {...listeners}
        className="shrink-0 touch-none"
        style={{ color: hovered ? "#C5CDD6" : "transparent", cursor: "grab", lineHeight: 0 }}
        aria-label="순서 변경"
      >
        <svg width="14" height="14" fill="currentColor" viewBox="0 0 14 14">
          <circle cx="4.5" cy="3.5" r="1.2" />
          <circle cx="9.5" cy="3.5" r="1.2" />
          <circle cx="4.5" cy="7" r="1.2" />
          <circle cx="9.5" cy="7" r="1.2" />
          <circle cx="4.5" cy="10.5" r="1.2" />
          <circle cx="9.5" cy="10.5" r="1.2" />
        </svg>
      </button>

      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id, !done)}
        aria-label={done ? "완료 해제" : "완료 처리"}
        style={{
          flexShrink: 0,
          width: "20px",
          height: "20px",
          borderRadius: "50%",
          border: `2px solid ${done ? "#3182F6" : hovered ? "#3182F6" : "#D1D5DB"}`,
          backgroundColor: done ? "#3182F6" : "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.15s",
          cursor: "pointer",
        }}
      >
        {done && (
          <svg width="10" height="10" fill="none" viewBox="0 0 10 10">
            <path d="M1.5 5l2.5 2.5 4.5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      {/* Title */}
      <div style={{ flex: 1, minWidth: 0, display: "flex", alignItems: "center", gap: "8px" }}>
        {editing ? (
          <input
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commitEdit}
            onKeyDown={(e) => {
              if (e.key === "Enter") commitEdit();
              if (e.key === "Escape") { setDraft(todo.title); setEditing(false); }
            }}
            style={{
              flex: 1,
              background: "transparent",
              fontSize: "14px",
              fontWeight: 500,
              color: "#191F28",
              outline: "none",
              borderBottom: "1.5px solid #3182F6",
              paddingBottom: "2px",
              caretColor: "#3182F6",
            }}
          />
        ) : (
          <span
            onClick={() => { if (!done) setEditing(true); }}
            style={{
              flex: 1,
              fontSize: "14px",
              fontWeight: 500,
              color: done ? "#8B95A1" : "#191F28",
              textDecoration: done ? "line-through" : "none",
              cursor: "text",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {todo.title}
          </span>
        )}

        {badge.label && !done && (
          <span
            style={{
              flexShrink: 0,
              fontSize: "11px",
              fontWeight: 600,
              padding: "2px 8px",
              borderRadius: "999px",
              backgroundColor: badge.bg,
              color: badge.color,
            }}
          >
            {badge.label}
          </span>
        )}
      </div>

      {/* Delete */}
      <button
        onClick={() => onDelete(todo.id)}
        onMouseEnter={() => setDeleteHovered(true)}
        onMouseLeave={() => setDeleteHovered(false)}
        aria-label="삭제"
        style={{
          flexShrink: 0,
          width: "28px",
          height: "28px",
          borderRadius: "8px",
          border: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: hovered ? 1 : 0,
          transition: "all 0.15s",
          cursor: "pointer",
          backgroundColor: deleteHovered ? "#FFF0F0" : "transparent",
          color: deleteHovered ? "#F04452" : "#B0B8C1",
        }}
      >
        <svg width="12" height="12" fill="none" viewBox="0 0 12 12">
          <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
