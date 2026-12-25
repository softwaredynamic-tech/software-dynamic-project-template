import { test, expect } from "vitest";
import { blocked } from "./guard.mjs";
test("protects default branch", () => {
  expect(blocked("git push", "main")).toBe(true);
  expect(blocked("git push origin HEAD:main", "feat/x")).toBe(true);
  expect(blocked("git push -u origin feat/x", "feat/x")).toBe(false);
});
test("keeps manual migrations separate", () => {
  expect(blocked("npm run db:migrate", "feat/x")).toBe(true);
  expect(blocked("npm run db:generate", "feat/x")).toBe(false);
});
