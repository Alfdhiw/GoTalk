import { it, expect } from "vitest";
import { Health } from "./index.ts";
it("rejects unknown version and unexpected fields", () => {
  const ok = { version: 1, status: "ok", mode: "mock" };
  expect(Health.safeParse({ ...ok, version: 2 }).success).toBe(false);
  expect(Health.safeParse({ ...ok, extra: true }).success).toBe(false);
});
