/**
 * Input/output directory layout: input/<category>/*.md → output/<category>/*.pdf|.docx
 * Categories: slides, sheets, docs, books, and any other subdirs present under inputDir.
 */
import { existsSync, readdirSync, mkdirSync } from "fs";
import { join, resolve } from "path";
import { cwd } from "process";
import type { SealConfig } from "./config.js";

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

/** Resolve input dir (project-relative) */
export function getInputDirPath(config: SealConfig): string {
  return resolve(cwd(), config.inputDir);
}

/** Resolve output dir (project-relative) */
export function getOutputDirPath(config: SealConfig): string {
  return resolve(cwd(), config.outputDir);
}

/** Ensure input and output roots exist; optionally ensure default category dirs under input */
export function ensureInputOutputDirs(config: SealConfig, createDefaultCategories = true): void {
  const inputRoot = getInputDirPath(config);
  const outputRoot = getOutputDirPath(config);
  if (!existsSync(inputRoot)) mkdirSync(inputRoot, { recursive: true });
  if (!existsSync(outputRoot)) mkdirSync(outputRoot, { recursive: true });
  if (createDefaultCategories) {
    for (const cat of DEFAULT_CATEGORIES) {
      const p = join(inputRoot, cat);
      if (!existsSync(p)) mkdirSync(p, { recursive: true });
    }
  }
}

/** List category names: default categories that exist under inputDir, plus any other subdirs */
export function listInputCategories(config: SealConfig): string[] {
  const inputRoot = getInputDirPath(config);
  if (!existsSync(inputRoot)) return [];
  const entries = readdirSync(inputRoot, { withFileTypes: true });
  const dirs = entries.filter((e) => e.isDirectory()).map((e) => e.name);
  const ordered: string[] = [];
  for (const c of DEFAULT_CATEGORIES) {
    if (dirs.includes(c)) ordered.push(c);
  }
  for (const d of dirs) {
    if (!DEFAULT_CATEGORIES.includes(d)) ordered.push(d);
  }
  return ordered;
}

/** List .md files in inputDir/category (basenames only, sorted) */
export function listMdInCategory(config: SealConfig, category: string): string[] {
  const dir = join(getInputDirPath(config), category);
  if (!existsSync(dir)) return [];
  const entries = readdirSync(dir, { withFileTypes: true });
  return entries
    .filter((e) => e.isFile() && e.name.toLowerCase().endsWith(".md"))
    .map((e) => e.name)
    .sort();
}

/** Full path for an input .md file in a category */
export function getInputMdPath(config: SealConfig, category: string, mdBasename: string): string {
  return join(getInputDirPath(config), category, mdBasename);
}

/** Output path for converted file: outputDir/category/basename.ext */
export function getOutputPathFor(config: SealConfig, category: string, mdBasename: string, format: string): string {
  const base = mdBasename.replace(/\.md$/i, "");
  const ext = format === "pdf" ? ".pdf" : format === "docx" ? ".docx" : "";
  return join(getOutputDirPath(config), category, `${base}${ext}`);
}
