import { buildApp } from "./app.ts";
import { config } from "./config.ts";
import { loopback } from "./ports.ts";

try {
  const settings = config();
  const app = buildApp();
  await app.listen({ host: loopback, port: settings.server });
  if (["info", "debug"].includes(settings.level))
    console.info("Server mock siap.");
} catch {
  console.error(
    "Server gagal dimulai. Periksa konfigurasi dan ketersediaan port.",
  );
  process.exitCode = 1;
}
