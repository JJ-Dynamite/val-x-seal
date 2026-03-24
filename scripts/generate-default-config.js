#!/usr/bin/env node
/**
 * Write default .val-x-seal.json to project root (or --path).
 * Usage: node scripts/generate-default-config.js [--path .val-x-seal.json]
 */
import { writeFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

async function main() {
  const pathArg = process.argv.indexOf("--path");
  const outPath = pathArg !== -1 && process.argv[pathArg + 1]
    ? join(ROOT, process.argv[pathArg + 1])
    : join(ROOT, ".val-x-seal.json");

  const { getDefaultConfig } = await import("../dist/lib/config.js");
  const config = getDefaultConfig();
  const json = JSON.stringify(config, null, 2);
  writeFileSync(outPath, json, "utf-8");
  console.log(`Wrote ${outPath}`);
  if (existsSync(outPath)) {
    console.log("Edit inputDir, outputDir, theme, watermark, etc. as needed.");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
