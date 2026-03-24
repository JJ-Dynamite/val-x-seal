#!/usr/bin/env node
/**
 * Initialize input/ and output/ dirs with default category folders (slides, sheets, docs, books).
 * Optionally write a short README in each category.
 * Usage: node scripts/init-input-dirs.js [--readme] [--input-dir name] [--output-dir name]
 */
import { mkdirSync, writeFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

const DEFAULT_CATEGORIES = [
  "slides",
  "sheets",
  "docs",
  "books",
  "offer-letters",
  "project-tech-proposal",
  "project-budget-proposal",
  "invoice",
];

const README_CONTENT = `# {{category}}

Put Markdown (.md) files here. Use **val-x-seal** interactive menu or:

\`\`\`
val-x-seal batch -c {{category}} -f pdf
\`\`\`

Converted files are written to \`output/{{category}}/\`.
`;

function parseArgs() {
  const args = process.argv.slice(2);
  let readme = false;
  let inputDir = "input";
  let outputDir = "output";
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--readme") readme = true;
    else if (args[i] === "--input-dir" && args[i + 1]) { inputDir = args[++i]; }
    else if (args[i] === "--output-dir" && args[i + 1]) { outputDir = args[++i]; }
  }
  return { readme, inputDir, outputDir };
}

function main() {
  const { readme, inputDir, outputDir } = parseArgs();
  const inputRoot = join(ROOT, inputDir);
  const outputRoot = join(ROOT, outputDir);

  if (!existsSync(inputRoot)) {
    mkdirSync(inputRoot, { recursive: true });
    console.log(`Created ${inputDir}/`);
  }
  if (!existsSync(outputRoot)) {
    mkdirSync(outputRoot, { recursive: true });
    console.log(`Created ${outputDir}/`);
  }

  for (const cat of DEFAULT_CATEGORIES) {
    const p = join(inputRoot, cat);
    if (!existsSync(p)) {
      mkdirSync(p, { recursive: true });
      console.log(`Created ${inputDir}/${cat}/`);
    }
    if (readme) {
      const readmePath = join(p, "README.md");
      if (!existsSync(readmePath)) {
        const content = README_CONTENT.replace(/\{\{category\}\}/g, cat);
        writeFileSync(readmePath, content, "utf-8");
        console.log(`  Wrote ${inputDir}/${cat}/README.md`);
      }
    }
  }

  console.log("Done. Add .md files to input/<category>/ and run val-x-seal batch or the interactive menu.");
}

main();
