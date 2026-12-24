import { buildApp } from "./app.ts";
const app = buildApp();
await app.listen({ host: "127.0.0.1", port: 3000 });
