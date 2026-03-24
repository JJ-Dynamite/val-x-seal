import chalk from "chalk";
import { loadConfig } from "../lib/config.js";
import { convertToPdf } from "../lib/pdf.js";
import { convertToDocx } from "../lib/docx.js";
import { convertToGoogleSlides } from "../lib/google/slides.js";
import { convertToGoogleSheets } from "../lib/google/sheets.js";
import { convertToGoogleDocs } from "../lib/google/docs.js";
import { ensureOutDir } from "../lib/paths.js";
import { ensureInputOutputDirs, listInputCategories, listMdInCategory, getInputMdPath, getOutputPathFor, } from "../lib/input-output-dirs.js";
const FORMATS = ["pdf", "docx", "slides", "sheets", "docs"];
export function batchCommand(parent) {
    parent
        .command("batch")
        .description("Convert all .md in input dir to output dir (or one category). Same layout: output/<category>/<file>.<ext>")
        .option("-c, --category <name>", "Only convert this category (e.g. slides, docs). Default: all categories")
        .option("-f, --format <format>", `Output format: ${FORMATS.join(", ")}`, "pdf")
        .option("--theme <name>", "Theme name", "serif")
        .option("--config <path>", "Config file path")
        .option("--watermark-text <text>", "Enable text watermark")
        .option("--no-watermark", "Disable watermark")
        .option("--letterhead", "Enable letterhead")
        .option("--no-letterhead", "Disable letterhead")
        .option("--sign-placeholders", "Insert signature placeholders")
        .action(async (opts) => {
        const format = opts.format.toLowerCase();
        if (!FORMATS.includes(format)) {
            console.error(chalk.red(`Invalid format: ${opts.format}. Use one of: ${FORMATS.join(", ")}`));
            process.exit(1);
        }
        try {
            const config = await loadConfig(opts.config);
            ensureInputOutputDirs(config);
            const categories = opts.category
                ? (listInputCategories(config).includes(opts.category) ? [opts.category] : [])
                : listInputCategories(config);
            if (categories.length === 0) {
                console.error(chalk.red(opts.category ? `Category "${opts.category}" not found under ${config.inputDir}/` : `No categories under ${config.inputDir}/. Add dirs (e.g. slides, docs).`));
                process.exit(1);
            }
            const theme = opts.theme ?? config.theme;
            const watermark = opts.watermarkText
                ? { ...config.watermark, enabled: true, type: "text", text: opts.watermarkText }
                : opts.watermark === false ? { ...config.watermark, enabled: false } : config.watermark;
            const letterheadEnabled = opts.letterhead !== undefined ? opts.letterhead : config.letterhead.enabled;
            const signatureOpts = opts.signPlaceholders ? { ...config.signature, enabled: true, placeholders: true } : config.signature;
            let total = 0;
            for (const category of categories) {
                const mdFiles = listMdInCategory(config, category);
                for (const mdName of mdFiles) {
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
                        console.log(chalk.gray(`  ${config.inputDir}/${category}/${mdName} → ${config.outputDir}/${category}/${mdName.replace(/\.md$/i, format === "pdf" ? ".pdf" : ".docx")}`));
                        total++;
                    }
                    catch (e) {
                        console.error(chalk.red(`${category}/${mdName}: ${e instanceof Error ? e.message : String(e)}`));
                    }
                }
            }
            console.log(chalk.green(`Done. ${total} file(s) converted.`));
        }
        catch (e) {
            console.error(chalk.red(e instanceof Error ? e.message : String(e)));
            process.exit(1);
        }
    });
}
//# sourceMappingURL=batch.js.map