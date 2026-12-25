import "server-only";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
export function required(key: string) {
  const value = process.env[key];
  if (!value) throw Error(`Missing ${key}`);
  return value;
}
function connect() {
  return drizzle(new Pool({ connectionString: required("DATABASE_URL"), max: 5 }));
}
const state = globalThis as typeof globalThis & { sdDb?: ReturnType<typeof connect> };
export function db() {
  state.sdDb ??= connect();
  return state.sdDb;
}
