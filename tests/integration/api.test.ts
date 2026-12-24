import { it, expect, afterAll } from "vitest";
import { buildApp } from "../../apps/server/src/app.ts";
import { StatusReply, ApiError } from "../../packages/contracts/src/index.ts";
const app = buildApp();
afterAll(async () => {
  await app.close();
});
const url = "/api/mock/status";
it("returns matching identifiers", async () => {
  const payload = {
    version: 1,
    type: "session.status",
    sessionId: crypto.randomUUID(),
    commandId: crypto.randomUUID(),
  };
  const result = await app.inject({ method: "POST", url, payload });
  expect(StatusReply.parse(result.json())).toEqual({
    ...payload,
    type: "session.state",
    state: "ready",
  });
});
it("rejects invalid commands", async () => {
  const result = await app.inject({
    method: "POST",
    url,
    payload: { version: 2 },
  });
  expect(result.statusCode).toBe(400);
  expect(ApiError.parse(result.json()).code).toBe("INVALID_COMMAND");
});
