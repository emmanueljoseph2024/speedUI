import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    open: true,
    fs: {
      // Allow Vite to read files outside docs/ (needed for ?raw imports
      // of ../src/... in LoginDocs.tsx and SignupDocs.tsx — the docs
      // inline the real component source at build time).
      allow: [".."],
    },
  },
  resolve: {
    alias: [
      {
        find: /^speedui-kit$/,
        replacement: resolve(__dirname, "../src/index.ts"),
      },
      {
        find: /^speedui-kit\/styles\.css$/,
        replacement: resolve(__dirname, "../src/styles/speedui.css"),
      },
    ],
  },
});