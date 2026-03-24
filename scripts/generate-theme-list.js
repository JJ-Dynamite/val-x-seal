#!/usr/bin/env node
/**
 * Generate themes/themes.json (array of preset theme IDs) and optionally themes/THEMES.md.
 * Run after build: npm run build && node scripts/generate-theme-list.js [--md]
 */
import { writeFileSync, mkdirSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const THEMES_DIR = join(ROOT, "themes");

async function main() {
  const { PRESET_THEME_IDS, PRESET_THEME_COUNT, CUSTOM_THEME_ID } = await import("../dist/lib/preset-themes.js");
  if (!existsSync(THEMES_DIR)) mkdirSync(THEMES_DIR, { recursive: true });

  const ids = [...PRESET_THEME_IDS];
  const payload = { count: ids.length, presetCount: PRESET_THEME_COUNT, customId: CUSTOM_THEME_ID, themeIds: ids };

  writeFileSync(join(THEMES_DIR, "themes.json"), JSON.stringify(payload, null, 2), "utf-8");
  console.log(`Generated themes/themes.json (${ids.length} theme IDs)`);

  if (process.argv.includes("--md")) {
    const lines = ["# Preset themes", "", `Total: ${ids.length} presets + \`${CUSTOM_THEME_ID}\`.`, "", "| # | Theme ID |", "|---|----------|"];
    ids.forEach((id, i) => { lines.push(`| ${i + 1} | \`${id}\` |`); });
    lines.push("", "Use with `--theme <id>` or in config `theme`.");
    writeFileSync(join(THEMES_DIR, "THEMES.md"), lines.join("\n"), "utf-8");
    console.log("Generated themes/THEMES.md");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
