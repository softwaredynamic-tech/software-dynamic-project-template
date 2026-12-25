import pg from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
export async function migrateDatabase(url) {
  if (!url) throw Error("Missing DATABASE_URL");
  const pool = new pg.Pool({ connectionString: url });
  try {
    await migrate(drizzle(pool), { migrationsFolder: "./drizzle" });
  } finally {
    await pool.end();
  }
}
if (import.meta.main) await migrateDatabase(process.env.DATABASE_URL);
