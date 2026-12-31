import {
  allKeys,
  invalid,
  local,
  ports,
  validateNames,
  type Values,
} from "./ports.ts";
export function config(
  system: Values = process.env,
  file: Values = local(new URL("../.env.local", import.meta.url)),
) {
  validateNames(
    file,
    allKeys.filter((k) => k !== "GOTALK_WEB_PORT"),
  );
  const environment = system.GOTALK_ENV ?? file.GOTALK_ENV ?? "development";
  const provider =
    system.GOTALK_PROVIDER_MODE ?? file.GOTALK_PROVIDER_MODE ?? "mock";
  const level = system.GOTALK_LOG_LEVEL ?? file.GOTALK_LOG_LEVEL ?? "info";
  if (
    !["development", "test"].includes(environment) ||
    provider !== "mock" ||
    !["debug", "info", "warn", "error", "silent"].includes(level)
  )
    invalid();
  return { ...ports(system, file), environment, provider, level };
}
