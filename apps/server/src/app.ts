import Fastify from "fastify";
import {
  Health,
  StatusCommand,
  StatusReply,
  ApiError,
} from "@gotalk/contracts";
export function buildApp() {
  const app = Fastify({ logger: false });
  app.get("/api/health", () =>
    Health.parse({ version: 1, status: "ok", mode: "mock" }),
  );
  app.post("/api/mock/status", (req, res) => {
    const parsed = StatusCommand.safeParse(req.body);
    if (!parsed.success)
      return res.code(400).send(
        ApiError.parse({
          version: 1,
          code: "INVALID_COMMAND",
          message: "Permintaan tidak valid.",
        }),
      );
    return StatusReply.parse({
      ...parsed.data,
      type: "session.state",
      state: "ready",
    });
  });
  return app;
}
