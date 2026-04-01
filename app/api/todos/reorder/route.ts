import { db } from "@/db";
import { todos } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

// POST /api/todos/reorder — accepts { ids: string[] } in new order
export async function POST(req: Request) {
  try {
    const { ids }: { ids: string[] } = await req.json();
    await Promise.all(
      ids.map((id, index) =>
        db.update(todos).set({ sortOrder: index }).where(eq(todos.id, id))
      )
    );
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to reorder." }, { status: 500 });
  }
}
