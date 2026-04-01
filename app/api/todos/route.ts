import { db } from "@/db";
import { todos } from "@/db/schema";
import { asc, max } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const all = await db.select().from(todos).orderBy(asc(todos.sortOrder), asc(todos.createdAt));
    return NextResponse.json(all);
  } catch {
    return NextResponse.json({ error: "Failed to load todos." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const title = (body.title ?? "").trim();
    if (!title) {
      return NextResponse.json({ error: "Title is required." }, { status: 400 });
    }

    // assign next sort order
    const [{ maxOrder }] = await db.select({ maxOrder: max(todos.sortOrder) }).from(todos);
    const sortOrder = (maxOrder ?? 0) + 1;

    const [created] = await db
      .insert(todos)
      .values({ title, notes: body.notes ?? null, priority: body.priority ?? "none", sortOrder })
      .returning();

    return NextResponse.json(created, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create todo." }, { status: 500 });
  }
}
