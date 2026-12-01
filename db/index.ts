import { drizzle } from "drizzle-orm/neon-http";

let db: ReturnType<typeof drizzle> | undefined;

export function getDb() {
  if (!db) {
    const databaseUrl = process.env.DATABASE_URL;

    if (!databaseUrl) {
      throw new Error("DATABASE_URL is required to access the database.");
    }

    db = drizzle(databaseUrl);
  }

  return db;
}
