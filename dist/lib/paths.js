import { existsSync, mkdirSync } from "fs";
import { homedir } from "os";
import { join, resolve, dirname, basename } from "path";
import { cwd } from "process";
export function resolveInputPath(input) {
    const p = resolve(cwd(), input);
    if (!existsSync(p))
        throw new Error(`Input file not found: ${p}`);
    return p;
}
export function ensureOutDir(outPath, format) {
    const ext = format === "pdf" ? ".pdf" : format === "docx" ? ".docx" : "";
    if (ext && outPath.endsWith(ext)) {
        const dir = dirname(outPath);
        if (dir !== "." && !existsSync(dir))
            mkdirSync(dir, { recursive: true });
        return;
    }
    if (!existsSync(outPath))
        mkdirSync(outPath, { recursive: true });
}
export function defaultOutputPath(inputPath, format) {
    const base = basename(inputPath, ".md");
    const ext = format === "pdf" ? ".pdf" : format === "docx" ? ".docx" : "";
    return join(dirname(inputPath), `${base}${ext}`);
}
function findConfigPathSync(cwdPath, explicitPath) {
    if (explicitPath)
        return explicitPath;
    const defaultConfigPaths = [".val-x-seal.json", ".val-x-seal.config.json"];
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
export { findConfigPathSync };
//# sourceMappingURL=paths.js.map