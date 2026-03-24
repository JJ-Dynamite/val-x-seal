/**
 * val-x seal CLI config.
 * Theme settings match granular preset/custom + hex colors + custom background (watermark/letterhead).
 * Config file: .val-x-seal.json or ~/.val-x-seal.json
 */
import { existsSync, readFileSync } from "fs";
import { homedir } from "os";
import { join } from "path";
import { cwd } from "process";
import { DEFAULT_THEME_COLORS_LIGHT } from "./theme-types.js";
export const DEFAULT_CONFIG = {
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
export function getDefaultConfig() {
    return JSON.parse(JSON.stringify(DEFAULT_CONFIG));
}
const defaultConfigPaths = [".val-x-seal.json", ".val-x-seal.config.json"];
function findConfigPath(cwdPath, explicitPath) {
    if (explicitPath)
        return explicitPath;
    for (const name of defaultConfigPaths) {
        const p = join(cwdPath, name);
        if (existsSync(p))
            return p;
    }
    const home = join(homedir(), ".val-x-seal.json");
    if (existsSync(home))
        return home;
    return null;
}
export async function loadConfig(explicitPath) {
    const configPath = findConfigPath(cwd(), explicitPath);
    const merged = getDefaultConfig();
    if (configPath) {
        const raw = readFileSync(configPath, "utf-8");
        const user = JSON.parse(raw);
        deepMerge(merged, user);
    }
    return merged;
}
function deepMerge(target, source) {
    for (const key of Object.keys(source)) {
        const s = source[key];
        if (s != null && typeof s === "object" && !Array.isArray(s) && typeof target[key] === "object") {
            deepMerge(target[key], s);
        }
        else if (s !== undefined) {
            target[key] = s;
        }
    }
}
/** Resolve effective theme colors (for PDF/DOCX): preset uses theme CSS; custom uses themeColors or light default */
export function getEffectiveThemeColors(config) {
    if (config.themeMode === "custom" && config.themeColors)
        return config.themeColors;
    return DEFAULT_THEME_COLORS_LIGHT;
}
//# sourceMappingURL=config.js.map