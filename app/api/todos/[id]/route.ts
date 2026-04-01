import { db } from "@/db";
import { todos } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

type Params = { params: Promise<{ id: string }> };

// PATCH /api/todos/:id — update title, notes, priority, or status
export async function PATCH(req: Request, { params }: Params) {
  try {
    const { id } = await params;
    const body = await req.json();

    const updates: Record<string, unknown> = { updatedAt: new Date() };

    if (body.title !== undefined) updates.title = body.title.trim();
    if (body.notes !== undefined) updates.notes = body.notes;
    if (body.priority !== undefined) updates.priority = body.priority;
    if (body.status !== undefined) {
      updates.status = body.status;
      // set completedAt when marking done; clear it when reverting to todo
      updates.completedAt = body.status === "done" ? new Date() : null;
    }

    const [updated] = await db
      .update(todos)
      .set(updates)
      .where(eq(todos.id, id))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Todo not found." }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Failed to update todo." }, { status: 500 });
  }
}

// DELETE /api/todos/:id — delete a todo
export async function DELETE(_req: Request, { params }: Params) {
  try {
    const { id } = await params;
    await db.delete(todos).where(eq(todos.id, id));
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete todo." }, { status: 500 });
  }
}
