/**
 * val-x seal CLI config.
 * Theme settings match granular preset/custom + hex colors + custom background (watermark/letterhead).
 * Config file: .val-x-seal.json or ~/.val-x-seal.json
 */
import { existsSync, readFileSync } from "fs";
import { homedir } from "os";
import { join } from "path";
import { cwd } from "process";
import type { ThemeColors, CustomBackground, RandomizeThemeMode, WatermarkConfig, LetterheadConfig, SignatureConfig } from "./theme-types.js";
import { DEFAULT_THEME_COLORS_LIGHT } from "./theme-types.js";

export interface SealConfig {
  template: string;
  theme: string;
  /** "preset" | "custom" */
  themeMode: "preset" | "custom";
  /** Used when themeMode is "custom" (hex colors) */
  themeColors?: ThemeColors;
  /** Custom background (watermark/letterhead-style full page) */
  customBackground: CustomBackground;
  /** Flip typed vs future text colors (contrast) */
  flipColors: boolean;
  /** Use main color for accents (colorful mode) */
  colorfulMode: boolean;
  /** Auto light/dark by system */
  autoSwitchTheme: boolean;
  /** Randomize theme after action */
  randomizeTheme: RandomizeThemeMode;
  defaultOutputPath: string;
  /** Root directory for .md sources (contains slides/, sheets/, docs/, books/, ...) */
  inputDir: string;
  /** Root directory for converted output (mirrors inputDir structure) */
  outputDir: string;

  watermark: WatermarkConfig;
  letterhead: LetterheadConfig;
  signature: SignatureConfig;

  /** PDF-specific (md-to-pdf / Puppeteer) */
  pdf: {
    format: "A4" | "Letter";
    margin: string;
    scale: number;
    printBackground: boolean;
    displayHeaderFooter: boolean;
    headerTemplate: string;
    footerTemplate: string;
    fontFamily: string;
    fontSize: string;
  };

  docx: {
    fontFamily: string;
    fontSize: number;
    margins: { top: number; right: number; bottom: number; left: number };
  };

  google: {
    titleFromFrontmatter: boolean;
    folderId?: string;
  };

  appearance: {
    codeBlockStyle: "highlight" | "plain" | "border";
    blockquoteStyle: "bar" | "italic" | "box";
    linkStyle: "underline" | "colored" | "both";
  };

  input: {
    removeFrontMatterInOutput: boolean;
    parseTables: boolean;
    parseTaskLists: boolean;
  };
}

/** Backward compat alias */
export type MdToProConfig = SealConfig;

export const DEFAULT_CONFIG: SealConfig = {
  template: "default",
  theme: "serif",
  themeMode: "preset",
  themeColors: undefined,
  customBackground: {
    enabled: false,
    size: "cover",
  },
  flipColors: false,
  colorfulMode: false,
  autoSwitchTheme: false,
  randomizeTheme: "off",
  defaultOutputPath: ".",
  inputDir: "input",
  outputDir: "output",

  watermark: {
    enabled: false,
    type: "text",
    text: "CONFIDENTIAL",
    position: "center",
    opacity: 0.15,
    fontSize: 48,
  },
  letterhead: {
    enabled: false,
    headerSize: "contain",
    footerSize: "contain",
  },
  signature: {
    enabled: false,
    placeholders: false,
    fields: [],
  },

  pdf: {
    format: "A4",
    margin: "20mm",
    scale: 1,
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: "<div></div>",
    footerTemplate: "<div style='font-size:9px;text-align:center;width:100%;'><span class='pageNumber'></span> / <span class='totalPages'></span></div>",
    fontFamily: '"Source Serif 4", "Noto Serif", Georgia, serif',
    fontSize: "12pt",
  },

  docx: {
    fontFamily: "Calibri",
    fontSize: 11,
    margins: { top: 720, right: 720, bottom: 720, left: 720 },
  },

  google: {
    titleFromFrontmatter: true,
    folderId: undefined,
  },

  appearance: {
    codeBlockStyle: "highlight",
    blockquoteStyle: "bar",
    linkStyle: "colored",
  },

  input: {
    removeFrontMatterInOutput: false,
    parseTables: true,
    parseTaskLists: true,
  },
};

export function getDefaultConfig(): SealConfig {
  return JSON.parse(JSON.stringify(DEFAULT_CONFIG));
}

const defaultConfigPaths = [".val-x-seal.json", ".val-x-seal.config.json"];

function findConfigPath(cwdPath: string, explicitPath?: string): string | null {
  if (explicitPath) return explicitPath;
  for (const name of defaultConfigPaths) {
    const p = join(cwdPath, name);
    if (existsSync(p)) return p;
  }
  const home = join(homedir(), ".val-x-seal.json");
  if (existsSync(home)) return home;
  return null;
}

export async function loadConfig(explicitPath?: string): Promise<SealConfig> {
  const configPath = findConfigPath(cwd(), explicitPath);
  const merged = getDefaultConfig();
  if (configPath) {
    const raw = readFileSync(configPath, "utf-8");
    const user = JSON.parse(raw) as Partial<SealConfig>;
    deepMerge(merged as unknown as Record<string, unknown>, user as Record<string, unknown>);
  }
  return merged;
}

function deepMerge(target: Record<string, unknown>, source: Record<string, unknown>): void {
  for (const key of Object.keys(source)) {
    const s = source[key];
    if (s != null && typeof s === "object" && !Array.isArray(s) && typeof (target as Record<string, unknown>)[key] === "object") {
      deepMerge((target as Record<string, unknown>)[key] as Record<string, unknown>, s as Record<string, unknown>);
    } else if (s !== undefined) {
      (target as Record<string, unknown>)[key] = s;
    }
  }
}

/** Resolve effective theme colors (for PDF/DOCX): preset uses theme CSS; custom uses themeColors or light default */
export function getEffectiveThemeColors(config: SealConfig): ThemeColors {
  if (config.themeMode === "custom" && config.themeColors) return config.themeColors;
  return DEFAULT_THEME_COLORS_LIGHT;
}
