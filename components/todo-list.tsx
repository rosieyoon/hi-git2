"use client";

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { SortableContext, arrayMove, verticalListSortingStrategy } from "@dnd-kit/sortable";
import type { Todo } from "@/db/schema";
import TodoItem from "./todo-item";
import EmptyState from "./empty-state";

type Props = {
  todos: Todo[];
  onToggle: (id: string, done: boolean) => Promise<void>;
  onRename: (id: string, title: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onReorder: (ids: string[]) => Promise<void>;
};

export default function TodoList({ todos, onToggle, onRename, onDelete, onReorder }: Props) {
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  if (todos.length === 0) return <EmptyState />;

  const active = todos.filter((t) => t.status === "todo");
  const done = todos.filter((t) => t.status === "done");

  async function handleDragEnd(event: DragEndEvent) {
    const { active: dragActive, over } = event;
    if (!over || dragActive.id === over.id) return;

    const oldIndex = active.findIndex((t) => t.id === dragActive.id);
    const newIndex = active.findIndex((t) => t.id === over.id);
    if (oldIndex === -1 || newIndex === -1) return;

    const reordered = arrayMove(active, oldIndex, newIndex);
    // all IDs in new order (active reordered + done unchanged)
    await onReorder([...reordered, ...done].map((t) => t.id));
  }

  return (
    <div>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={active.map((t) => t.id)} strategy={verticalListSortingStrategy}>
          {active.map((t) => (
            <TodoItem key={t.id} todo={t} onToggle={onToggle} onRename={onRename} onDelete={onDelete} />
          ))}
        </SortableContext>
      </DndContext>

      {done.length > 0 && (
        <>
          <div className="flex items-center gap-3 px-1 pt-4 pb-2">
            <span className="text-[11px] font-semibold text-stone-400 uppercase tracking-wider">
              Completed · {done.length}
            </span>
            <div className="flex-1 h-px bg-stone-100" />
          </div>
          {done.map((t) => (
            <TodoItem key={t.id} todo={t} onToggle={onToggle} onRename={onRename} onDelete={onDelete} />
          ))}
        </>
      )}
    </div>
  );
}
