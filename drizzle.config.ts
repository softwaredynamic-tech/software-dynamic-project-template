import { defineConfig } from "drizzle-kit";
export default defineConfig({
  dialect: "postgresql",
  schema: "./features/**/schema.ts",
  out: "./drizzle",
  strict: true,
});
