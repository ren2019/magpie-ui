import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { catalogMarkdown } from "./build/markdown.ts";

export default defineConfig(({ command, isPreview }) => ({
  plugins: [react(), catalogMarkdown(new URL(".", import.meta.url))],
  base: "./",
  resolve: command === "serve" && !isPreview
    ? { alias: [
        { find: /^@magpie-ui\/react\/blocks$/, replacement: fileURLToPath(new URL("../../src/blocks/index.ts", import.meta.url)) },
        { find: /^@magpie-ui\/react$/, replacement: fileURLToPath(new URL("../../src/index.ts", import.meta.url)) },
        { find: /^@magpie-ui\/react\/theme$/, replacement: fileURLToPath(new URL("../../src/theme/index.ts", import.meta.url)) },
      ] }
    : undefined,
}));
