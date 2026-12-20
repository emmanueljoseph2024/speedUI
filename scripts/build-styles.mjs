#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { mkdirSync, existsSync, statSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const srcDir = resolve(root, "src");

const input = resolve(srcDir, "styles-entry.css");
const output = resolve(srcDir, "styles/speedui.css");
const config = resolve(srcDir, "tailwind.config.js");
const cli = resolve(srcDir, "node_modules", "tailwindcss", "lib", "cli.js");

if (!existsSync(cli)) {
  console.error(`✗ Tailwind CLI not found: ${cli}`);
  process.exit(1);
}

mkdirSync(dirname(output), { recursive: true });

try {
  // Call node directly on the CLI JS file — avoids Windows .cmd shim issues
  execFileSync(process.execPath, [cli, "-i", input, "-o", output, "--config", config, "--minify"], {
    cwd: srcDir,
    stdio: "inherit",
  });
} catch (err) {
  console.error("✗ Tailwind compilation failed.");
  process.exit(1);
}

const size = statSync(output).size;
if (size === 0) {
  console.warn("⚠ Compiled stylesheet is empty (expected until components exist).");
  process.exit(0);
}

console.log(`✓ Compiled styles → ${output} (${(size / 1024).toFixed(1)} KB)`);