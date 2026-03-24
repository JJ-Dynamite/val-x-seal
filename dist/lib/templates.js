import { readdirSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { PRESET_THEME_IDS, PRESET_THEME_COUNT, CUSTOM_THEME_ID } from "./preset-themes.js";
const __dirname = dirname(fileURLToPath(import.meta.url));
const TEMPLATES_DIR = join(__dirname, "..", "..", "templates");
const THEMES_DIR = join(__dirname, "..", "..", "themes");
const BUILTIN_TEMPLATES = ["default", "academic", "minimal", "report"];
export function listTemplates() {
    try {
        if (existsSync(TEMPLATES_DIR)) {
            const names = readdirSync(TEMPLATES_DIR, { withFileTypes: true })
                .filter((d) => d.isDirectory())
                .map((d) => d.name);
            return [...new Set([...BUILTIN_TEMPLATES, ...names])];
        }
    }
    catch {
        // ignore
    }
    return BUILTIN_TEMPLATES;
}
export function listThemes() {
    const presets = [...PRESET_THEME_IDS.slice(0, PRESET_THEME_COUNT), CUSTOM_THEME_ID];
    try {
        if (existsSync(THEMES_DIR)) {
            const names = readdirSync(THEMES_DIR, { withFileTypes: true })
                .filter((d) => d.isFile() && d.name.endsWith(".css"))
                .map((d) => d.name.replace(/\.css$/, ""));
            return [...new Set([...presets, ...names])];
        }
    }
    catch {
        // ignore
    }
    return presets;
}
export function getTemplatePath(name) {
    const p = join(TEMPLATES_DIR, name);
    return existsSync(p) ? p : null;
}
export function getThemePath(name) {
    const p = join(THEMES_DIR, `${name}.css`);
    return existsSync(p) ? p : null;
}
//# sourceMappingURL=templates.js.map