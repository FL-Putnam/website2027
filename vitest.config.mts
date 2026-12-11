import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "@schema": fileURLToPath(new URL("./storyblok", import.meta.url)),
      // `server-only` throws outside a React Server environment; tests run in Node.
      "server-only": fileURLToPath(new URL("./scripts/test-stubs/server-only.ts", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts", "scripts/**/*.test.ts", "storyblok/**/*.test.ts"],
  },
});
