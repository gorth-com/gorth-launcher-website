import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  envDir: false,
  cacheDir: ".vite/tests",
  define: {
    "import.meta.env.OAUTH_COOKIE_PREFIX": JSON.stringify("gorth"),
    "import.meta.env.VITE_PUBLIC_AUTH_URL": JSON.stringify(
      "http://localhost:3000",
    ),
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL(".", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    cache: false,
    fsModuleCachePath: ".vite/tests/fs",
    include: ["tests/**/*.test.ts"],
    restoreMocks: true,
    fileParallelism: false,
    testTimeout: 15000,
  },
});
