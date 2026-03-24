#!/usr/bin/env node
/**
 * Generate 187 preset theme CSS files in themes/ from palette data.
 * Run after build: npm run build && node scripts/generate-themes.js
 */
import { writeFileSync, mkdirSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { getPalette, cssForPalette } from "./preset-palettes.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const THEMES_DIR = join(ROOT, "themes");

async function main() {
  const { PRESET_THEME_IDS } = await import("../dist/lib/preset-themes.js");
  if (!existsSync(THEMES_DIR)) mkdirSync(THEMES_DIR, { recursive: true });

  let count = 0;
  for (const id of PRESET_THEME_IDS) {
    const palette = getPalette(id);
    const css = cssForPalette(palette);
    const path = join(THEMES_DIR, `${id}.css`);
    writeFileSync(path, css, "utf-8");
    count++;
  }
  console.log(`Generated ${count} theme CSS files in themes/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
