import { defineConfig } from "@playwright/test";

const url = "http://127.0.0.1:4173";

export default defineConfig({
  testDir: "./tests/browser",
  use: { baseURL: url },
  webServer: {
    command: "pnpm --filter @magpie-ui/catalog preview --host 127.0.0.1 --port 4173 --strictPort --bypass-lock",
    url,
  },
});
