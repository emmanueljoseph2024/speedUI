import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    open: true,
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