import { existsSync, readFileSync, lstatSync } from "node:fs";
import { parseEnv } from "node:util";

export type Values = Record<string, string | undefined>;
export const loopback = "127.0.0.1";
export function invalid(): never {
  throw new Error("Konfigurasi lokal tidak valid. Periksa panduan lingkungan.");
}
export function local(file: URL): Values {
  try {
    if (!existsSync(file)) return {};
    if (!lstatSync(file).isFile()) invalid();
    return parseEnv(readFileSync(file, "utf8"));
  } catch {
    return invalid();
  }
}
export function validateNames(values: Values, keys: string[]) {
  for (const key of Object.keys(values))
    if (/^gotalk_/i.test(key) && !keys.includes(key)) invalid();
}
export const portKeys = ["GOTALK_SERVER_PORT", "GOTALK_WEB_PORT"];
export const allKeys = [
  ...portKeys,
  "GOTALK_ENV",
  "GOTALK_PROVIDER_MODE",
  "GOTALK_LOG_LEVEL",
];
export function port(value: string) {
  if (!/^[0-9]+$/.test(value)) invalid();
  const n = Number(value);
  if (n < 1 || n > 65535) invalid();
  return n;
}
export function ports(system: Values, file: Values) {
  validateNames(system, allKeys);
  const server = port(
    system.GOTALK_SERVER_PORT ?? file.GOTALK_SERVER_PORT ?? "3000",
  );
  const web = port(system.GOTALK_WEB_PORT ?? file.GOTALK_WEB_PORT ?? "5173");
  if (server === web) invalid();
  return { server, web };
}
