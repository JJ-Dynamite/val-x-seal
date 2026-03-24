/**
 * MSF-style interactive menu when running val-x-seal with no arguments.
 * Convert uses input dir / output dir: select category → .md files → format → output with clean dir alignment.
 */
import * as readline from "readline";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { execSync } from "child_process";
import chalk from "chalk";
import { loadConfig } from "./config.js";
import { convertToPdf } from "./pdf.js";
import { convertToDocx } from "./docx.js";
import { convertToGoogleSlides } from "./google/slides.js";
import { convertToGoogleSheets } from "./google/sheets.js";
import { convertToGoogleDocs } from "./google/docs.js";
import { ensureOutDir } from "./paths.js";
import { ensureInputOutputDirs, listInputCategories, listMdInCategory, getInputMdPath, getOutputPathFor, } from "./input-output-dirs.js";
import { runDocumentWizard } from "./document-wizard.js";
const FORMATS = ["pdf", "docx", "slides", "sheets", "docs"];
const THEME_SAMPLES = ["default", "serif", "sans", "nord_dark", "nord_light", "dracula", "github_light", "github_dark", "gruvbox_dark", "tokyo_night", "mono"];
function ask(rl, promptText, defaultValue) {
    const suffix = defaultValue !== undefined ? ` [${defaultValue}]` : "";
    return new Promise((resolve) => {
        rl.question(`${promptText}${suffix}: `, (answer) => {
            resolve((answer.trim() || defaultValue) ?? "");
        });
    });
}
function askChoice(rl, promptText, options) {
    const numbered = options.map((o, i) => `  ${i + 1}) ${o}`).join("\n");
    return new Promise((resolve) => {
        rl.question(`${promptText}\n${numbered}\nChoice (1-${options.length}): `, (answer) => {
            const n = parseInt(answer.trim(), 10);
            if (n >= 1 && n <= options.length)
                resolve(options[n - 1]);
            else
                resolve(options[0]);
        });
    });
}
export function createRl() {
    return readline.createInterface({ input: process.stdin, output: process.stdout });
}
export async function runBannerThenMenu() {
    const { runBannerAnimation } = await import("./banner.js");
    await runBannerAnimation(1200, 100);
}
/** Show main menu and return choice: "1" | "2" | "3" | "4" | "5" | "6" | "0" */
export async function showMainMenu(rl) {
    const menu = `
  [1] Convert    Markdown → PDF / DOCX / Google (slides, sheets, docs)
  [2] Config     Show / edit / get settings
  [3] Templates  List templates or themes
  [4] Theme      Show theme, list presets, or custom colors
  [5] Help       Full manual
  [6] Generate   Templates, themes (CSS + list), or theme list only
  [7] Document wizard  Invoice, offer letter, project proposals (asks items, prices, department)
  [0] Exit

`;
    console.log(menu);
    const answer = await ask(rl, "Select option", "1");
    const n = answer.trim() || "1";
    return ["0", "1", "2", "3", "4", "5", "6", "7"].includes(n) ? n : "1";
}
/** Build argv for convert command from interactive prompts (single-file fallback) */
function runSingleFileConvertFlow(rl) {
    return (async () => {
        const input = await ask(rl, "Input Markdown file", "doc.md");
        if (!input)
            return [];
        const format = await askChoice(rl, "Output format", [...FORMATS]);
        const output = await ask(rl, "Output path", ".");
        const theme = await askChoice(rl, "Theme", THEME_SAMPLES);
        const watermarkYn = await ask(rl, "Text watermark? (y/n)", "n");
        const letterheadYn = await ask(rl, "Letterhead? (y/n)", "n");
        const signYn = await ask(rl, "Signature placeholders? (y/n)", "n");
        const argv = ["node", "val-x-seal", "convert", input, "-f", format, "-o", output, "--theme", theme];
        if (watermarkYn.toLowerCase().startsWith("y")) {
            const text = await ask(rl, "Watermark text", "CONFIDENTIAL");
            argv.push("--watermark-text", text);
        }
        else
            argv.push("--no-watermark");
        if (letterheadYn.toLowerCase().startsWith("y"))
            argv.push("--letterhead");
        else
            argv.push("--no-letterhead");
        if (signYn.toLowerCase().startsWith("y"))
            argv.push("--sign-placeholders");
        return argv;
    })();
}
/** Convert flow: input dir → select category → select .md → select format → convert to output dir. Returns argv for single-file fallback, or "converted" when batch done. */
export async function runConvertFlow(rl) {
    const config = await loadConfig();
    ensureInputOutputDirs(config);
    const categories = listInputCategories(config);
    if (categories.length === 0) {
        console.log(chalk.yellow("No categories in input dir. Use single-file mode."));
        return runSingleFileConvertFlow(rl);
    }
    const category = await askChoice(rl, "From input dir: select category", categories);
    const mdFiles = listMdInCategory(config, category);
    if (mdFiles.length === 0) {
        console.log(chalk.yellow(`No .md files in input/${category}. Add files or use single-file mode.`));
        return runSingleFileConvertFlow(rl);
    }
    const fileOptions = ["[ All ]", ...mdFiles];
    const fileChoice = await askChoice(rl, "Select file to convert", fileOptions);
    const toConvert = fileChoice === "[ All ]" ? mdFiles : [fileChoice];
    const format = await askChoice(rl, "Convert to format", [...FORMATS]);
    const theme = await askChoice(rl, "Theme", THEME_SAMPLES);
    const watermarkYn = await ask(rl, "Text watermark? (y/n)", "n");
    const letterheadYn = await ask(rl, "Letterhead? (y/n)", "n");
    const signYn = await ask(rl, "Signature placeholders? (y/n)", "n");
    const watermark = watermarkYn.toLowerCase().startsWith("y")
        ? { ...config.watermark, enabled: true, type: "text", text: (await ask(rl, "Watermark text", "CONFIDENTIAL")) || "CONFIDENTIAL" }
        : { ...config.watermark, enabled: false };
    const letterheadEnabled = letterheadYn.toLowerCase().startsWith("y");
    const signatureOpts = signYn.toLowerCase().startsWith("y")
        ? { ...config.signature, enabled: true, placeholders: true }
        : config.signature;
    for (const mdName of toConvert) {
        const inputPath = getInputMdPath(config, category, mdName);
        const outPath = getOutputPathFor(config, category, mdName, format);
        ensureOutDir(outPath, format);
        try {
            if (format === "pdf") {
                await convertToPdf(inputPath, outPath, {
                    template: config.template,
                    theme,
                    themeColors: config.themeMode === "custom" ? config.themeColors : undefined,
                    customBackground: config.customBackground,
                    watermark,
                    letterhead: { ...config.letterhead, enabled: letterheadEnabled },
                    signature: signatureOpts,
                    ...config.pdf,
                });
            }
            else if (format === "docx") {
                await convertToDocx(inputPath, outPath, { template: config.template, theme, ...config.docx });
            }
            else if (format === "slides") {
                await convertToGoogleSlides(inputPath, outPath, { template: config.template, theme, ...config.google });
            }
            else if (format === "sheets") {
                await convertToGoogleSheets(inputPath, outPath, { template: config.template, theme, ...config.google });
            }
            else if (format === "docs") {
                await convertToGoogleDocs(inputPath, outPath, { template: config.template, theme, ...config.google });
            }
            console.log(chalk.gray(`  ${category}/${mdName} → output/${category}/${mdName.replace(/\.md$/i, format === "pdf" ? ".pdf" : ".docx")}`));
        }
        catch (e) {
            console.error(chalk.red(`${mdName}: ${e instanceof Error ? e.message : String(e)}`));
        }
    }
    console.log(chalk.green("Done."));
    return "converted";
}
/** Build argv for config command */
export async function runConfigFlow(rl) {
    const sub = await askChoice(rl, "Config action", ["show", "edit", "get", "init"]);
    if (sub === "init") {
        const readme = await ask(rl, "Add README in each category? (y/n)", "n");
        const writeConfig = await ask(rl, "Write default .val-x-seal.json? (y/n)", "n");
        const argv = ["node", "val-x-seal", "init"];
        if (readme.toLowerCase().startsWith("y"))
            argv.push("--readme");
        if (writeConfig.toLowerCase().startsWith("y"))
            argv.push("--config");
        try {
            const { execSync } = await import("child_process");
            const { join } = await import("path");
            const scriptPath = join(ROOT, "scripts", "init-input-dirs.js");
            execSync(`node "${scriptPath}"${argv.includes("--readme") ? " --readme" : ""}`, { cwd: ROOT, stdio: "inherit" });
            if (argv.includes("--config")) {
                execSync(`node "${join(ROOT, "scripts", "generate-default-config.js")}"`, { cwd: ROOT, stdio: "inherit" });
            }
            console.log(chalk.green("Init done."));
        }
        catch (e) {
            if (e instanceof Error && "status" in e) {
                console.error(chalk.red("Run 'npm run build' first if you used 'Write default config'."));
            }
            throw e;
        }
        return "ran";
    }
    if (sub === "show")
        return ["node", "val-x-seal", "config", "show"];
    if (sub === "edit") {
        const defaults = await ask(rl, "Write defaults to file? (y/n)", "n");
        if (defaults.toLowerCase().startsWith("y"))
            return ["node", "val-x-seal", "config", "edit", "--defaults"];
        return ["node", "val-x-seal", "config", "edit"];
    }
    const key = await ask(rl, "Config key (e.g. theme, pdf.format)", "theme");
    return ["node", "val-x-seal", "config", "get", key || "theme"];
}
/** Build argv for templates command */
export async function runTemplatesFlow(rl) {
    const sub = await askChoice(rl, "Templates action", ["list", "themes"]);
    return ["node", "val-x-seal", "templates", sub];
}
/** Build argv for theme command */
export async function runThemeFlow(rl) {
    const sub = await askChoice(rl, "Theme action", ["show", "presets", "colors"]);
    if (sub === "colors") {
        const variant = await askChoice(rl, "Palette", ["light", "dark"]);
        return ["node", "val-x-seal", "theme", "colors", variant === "dark" ? "--dark" : "--light"];
    }
    return ["node", "val-x-seal", "theme", sub];
}
const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..", "..");
const GENERATORS = [
    "templates       Company doc templates (all categories & departments)",
    "themes          Generate 187 theme CSS + themes.json (+ optional THEMES.md)",
    "theme-list      Generate themes/themes.json only (optional --md for THEMES.md)",
];
const GENERATOR_SCRIPTS = {
    "templates": "generate-templates.js",
    "themes": "generate-themes.js",
    "theme-list": "generate-theme-list.js",
};
/** Run a generator: templates | themes | theme-list. Returns "ran". */
export async function runGeneratorsFlow(rl) {
    const choice = await askChoice(rl, "Generate", [...GENERATORS]);
    const key = Object.keys(GENERATOR_SCRIPTS).find((k) => choice.startsWith(k)) ?? "templates";
    const script = GENERATOR_SCRIPTS[key];
    const scriptPath = join(ROOT, "scripts", script);
    let extra = "";
    if (key === "theme-list") {
        const md = await ask(rl, "Also generate THEMES.md? (y/n)", "n");
        if (md.toLowerCase().startsWith("y"))
            extra = " --md";
    }
    else if (key === "templates") {
        const ow = await ask(rl, "Overwrite existing templates? (y/n)", "n");
        if (ow.toLowerCase().startsWith("y"))
            extra = " --overwrite";
    }
    try {
        execSync(`node "${scriptPath}"${extra}`, { cwd: ROOT, stdio: "inherit" });
        if (key === "themes") {
            const md = await ask(rl, "Also generate THEMES.md? (y/n)", "n");
            execSync(`node "${join(ROOT, "scripts", "generate-theme-list.js")}"${md.toLowerCase().startsWith("y") ? " --md" : ""}`, { cwd: ROOT, stdio: "inherit" });
        }
        console.log(chalk.green("Done."));
    }
    catch (e) {
        if (e instanceof Error && "status" in e) {
            console.error(chalk.red("For themes / theme-list run 'npm run build' first."));
        }
        throw e;
    }
    return "ran";
}
/** Run interactive loop: menu → build argv → parseAsync. Exits after running one command. */
export async function runInteractive(program) {
    if (!process.stdin.isTTY) {
        program.outputHelp();
        process.exit(0);
    }
    const rl = createRl();
    try {
        await runBannerThenMenu();
        const choice = await showMainMenu(rl);
        rl.close();
        if (choice === "0") {
            process.exit(0);
        }
        if (choice === "5") {
            program.outputHelp();
            process.exit(0);
        }
        let argv = [];
        const rl2 = createRl();
        try {
            if (choice === "1") {
                const result = await runConvertFlow(rl2);
                if (result === "converted") {
                    rl2.close();
                    return;
                }
                argv = result;
            }
            else if (choice === "2") {
                const result = await runConfigFlow(rl2);
                if (result === "ran") {
                    rl2.close();
                    return;
                }
                argv = result;
            }
            else if (choice === "3")
                argv = await runTemplatesFlow(rl2);
            else if (choice === "4")
                argv = await runThemeFlow(rl2);
            else if (choice === "6") {
                const result = await runGeneratorsFlow(rl2);
                if (result === "ran") {
                    rl2.close();
                    return;
                }
                argv = result;
            }
            else if (choice === "7") {
                const config = await loadConfig();
                ensureInputOutputDirs(config);
                const result = await runDocumentWizard(rl2, config);
                if (typeof result === "object" &&
                    result !== null &&
                    "convert" in result &&
                    result.convert === true &&
                    "generatedPath" in result &&
                    typeof result.generatedPath === "string") {
                    const genPath = result.generatedPath;
                    const parts = genPath.split(/[/\\]/);
                    const basename = parts[parts.length - 1];
                    const category = parts[parts.length - 2];
                    const outPath = getOutputPathFor(config, category, basename, "pdf");
                    ensureOutDir(outPath, "pdf");
                    await convertToPdf(genPath, outPath, {
                        template: config.template,
                        theme: config.theme,
                        themeColors: config.themeMode === "custom" ? config.themeColors : undefined,
                        customBackground: config.customBackground,
                        watermark: config.watermark,
                        letterhead: config.letterhead,
                        ...config.pdf,
                    });
                    console.log(chalk.green(`Converted to ${outPath}`));
                }
                rl2.close();
                return;
            }
            rl2.close();
        }
        catch (e) {
            rl2.close();
            throw e;
        }
        if (argv.length === 0) {
            console.log("Cancelled.");
            process.exit(0);
        }
        await program.parseAsync(argv);
    }
    finally {
        rl.close();
    }
}
//# sourceMappingURL=interactive.js.map