import {config} from "../apps/server/src/config.ts"
import {publicConfig} from "../apps/web/public-config.ts"

try {
  const backend = config()
  const proxy = publicConfig("development")
  if (backend.server !== proxy.server) throw new Error()
} catch {
  console.error("Konfigurasi dev tidak valid atau port proxy berbeda. Gunakan override proses bersama.")
  process.exitCode = 1
}
