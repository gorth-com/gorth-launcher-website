import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  envDir: false,
  cacheDir: join(tmpdir(), "gorth-tests", "gorth-launcher-website", "vite"),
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
    fsModuleCachePath: join(tmpdir(), "gorth-tests", "gorth-launcher-website", "fs"),
    include: ["tests/**/*.test.ts"],
    restoreMocks: true,
    fileParallelism: false,
    testTimeout: 15000,
  },
});
