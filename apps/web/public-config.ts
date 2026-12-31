import {
  invalid,
  local,
  ports,
  portKeys,
  type Values,
} from "../server/src/ports.ts";
export function publicConfig(
  mode: string,
  system: Values = process.env,
  root = new URL("./", import.meta.url),
) {
  if (!/^[a-zA-Z0-9_-]+$/.test(mode)) invalid();
  if (Object.keys(system).some((k) => /^vite_/i.test(k))) invalid();
  // Jangan biarkan Vite memuat atau mengekspansi sumber tambahan.
  for (const name of [".env", ".env." + mode, ".env." + mode + ".local"]) {
    if (Object.keys(local(new URL(name, root))).length) invalid();
  }
  const file = local(new URL(".env.local", root));
  if (Object.keys(file).some((k) => !portKeys.includes(k))) invalid();
  return ports(system, file);
}
