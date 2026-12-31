import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
  },
  resolve: {
    alias: [
      // Exact match for the package root — do NOT prefix-match subpaths
      {
        find: /^speedui-kit$/,
        replacement: resolve(__dirname, "../src/index.ts"),
      },
      // Explicitly map the CSS subpath to the compiled stylesheet
      {
        find: /^speedui-kit\/styles\.css$/,
        replacement: resolve(__dirname, "../src/styles/speedui.css"),
      },
    ],
  },
});