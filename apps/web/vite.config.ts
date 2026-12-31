import { defineConfig } from "vite";
import { publicConfig } from "./public-config.ts";
import { loopback } from "../server/src/ports.ts";
export default defineConfig(({ mode }) => {
  const { web, server } = publicConfig(mode);
  return {
    envDir: false,
    envPrefix: [],
    server: {
      host: loopback,
      port: web,
      strictPort: true,
      cors: false,
      proxy: { "/api": "http://" + loopback + ":" + server },
    },
    preview: { host: loopback, strictPort: true, cors: false },
    esbuild: { jsx: "automatic" },
  };
});
