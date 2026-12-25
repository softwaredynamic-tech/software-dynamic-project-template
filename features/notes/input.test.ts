import { test, expect } from "vitest";
import { noteInput } from "./input";
test("AC-1 trims spaces", () => expect(noteInput.parse("  Hola ")).toBe("Hola"));
test.each(["  ", "x".repeat(241), null])("AC-2 rejects invalid input %s", (value) =>
  expect(noteInput.safeParse(value).success).toBe(false),
);
test("AC-2 allows 240 characters", () =>
  expect(noteInput.safeParse("a".repeat(240)).success).toBe(true));
