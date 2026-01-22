import { defineConfig } from "vite";

export default defineConfig({
  publicDir: "src/assets",
  build: {
    emptyOutDir: true,
    rollupOptions: {
      input: {
        background: "src/background/index.ts",
        content: "src/content/index.ts",
        popup: "src/popup/index.html",
      },
      output: {
        entryFileNames: "[name]/index.js",
      },
    },
  },
});
