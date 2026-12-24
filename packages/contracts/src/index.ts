import { z } from "zod";
export const Health = z.strictObject({
  version: z.literal(1),
  status: z.literal("ok"),
  mode: z.literal("mock"),
});
export type Health = z.infer<typeof Health>;
export const StatusCommand = z.strictObject({
  version: z.literal(1),
  type: z.literal("session.status"),
  sessionId: z.uuid(),
  commandId: z.uuid(),
});
export const StatusReply = StatusCommand.extend({
  type: z.literal("session.state"),
  state: z.literal("ready"),
});
export const ApiError = z.strictObject({
  version: z.literal(1),
  code: z.enum(["INVALID_COMMAND", "UNAVAILABLE"]),
  message: z.string(),
});
