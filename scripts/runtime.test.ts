import { test, expect } from "vitest";
import { identity, port } from "./runtime.mjs";
import { createServer } from "node:net";
test("IDs are stable per worktree and split dev from e2e", () => {
  const a = identity("/a", "dev");
  expect(identity("/a", "dev")).toBe(a);
  expect(new Set([a, identity("/b", "dev"), identity("/a", "e2e")]).size).toBe(3);
});
test("an occupied loopback port is skipped", async () => {
  const server = createServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    const address = server.address();
    if (!address || typeof address === "string") throw Error("No address");
    expect(await port()).not.toBe(address.port);
  } finally {
    server.close();
  }
});
