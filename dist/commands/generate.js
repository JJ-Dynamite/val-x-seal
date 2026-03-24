import chalk from "chalk";
import { execSync } from "child_process";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..", "..");
const SCRIPTS = {
    templates: "generate-templates.js",
    themes: "generate-themes.js",
    "theme-list": "generate-theme-list.js",
};
export function generateCommand(parent) {
    const gen = parent
        .command("generate <type>")
        .description("Generate assets: templates (company doc .md) | themes (187 CSS) | theme-list (themes.json, optional THEMES.md)");
    gen
        .option("--overwrite", "Overwrite existing templates (templates only)")
        .option("--md", "Also generate THEMES.md (theme-list only)")
        .option("--input-dir <dir>", "Input root dir (templates only)", "input")
        .action((type, opts) => {
        const key = type.toLowerCase().replace(/_/g, "-");
        const script = SCRIPTS[key];
        if (!script) {
            console.error(chalk.red(`Unknown type: ${type}. Use: templates | themes | theme-list`));
            process.exit(1);
        }
        try {
            const scriptPath = join(ROOT, "scripts", script);
            const parts = [];
            if (key === "templates" && opts.overwrite)
                parts.push("--overwrite");
            if (key === "templates" && opts.inputDir)
                parts.push("--input-dir", opts.inputDir);
            if (key === "theme-list" && opts.md)
                parts.push("--md");
            const extra = parts.length ? " " + parts.map((p) => (p.includes(" ") ? `"${p}"` : p)).join(" ") : "";
            execSync(`node "${scriptPath}"${extra}`, { cwd: ROOT, stdio: "inherit" });
            if (key === "themes") {
                execSync(`node "${join(ROOT, "scripts", "generate-theme-list.js")}"`, { cwd: ROOT, stdio: "inherit" });
            }
            console.log(chalk.green("Done."));
        }
        catch (e) {
            if (e instanceof Error && "status" in e) {
                console.error(chalk.red("For themes / theme-list run 'npm run build' first (needs dist/lib/preset-themes.js)."));
            }
            throw e;
        }
    });
}
//# sourceMappingURL=generate.js.map