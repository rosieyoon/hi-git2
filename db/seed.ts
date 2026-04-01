import { db } from "./index";
import { todos } from "./schema";

async function seed() {
  await db.insert(todos).values([
    { title: "Review project brief", priority: "medium" },
    { title: "Set up Neon database", priority: "medium" },
    { title: "Deploy to Vercel", priority: "low" },
    { title: "Write README", priority: "low" },
    { title: "Test all CRUD endpoints", priority: "none" },
  ]);
  console.log("Seeded 5 todos.");
  process.exit(0);
}

seed().catch(console.error);
