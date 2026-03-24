import chalk from "chalk";
import { convertToPdf } from "../lib/pdf.js";
import { convertToDocx } from "../lib/docx.js";
import { convertToGoogleSlides } from "../lib/google/slides.js";
import { convertToGoogleSheets } from "../lib/google/sheets.js";
import { convertToGoogleDocs } from "../lib/google/docs.js";
import { loadConfig } from "../lib/config.js";
import { resolveInputPath, ensureOutDir } from "../lib/paths.js";
const FORMATS = ["pdf", "docx", "slides", "sheets", "docs"];
export function convertCommand(parent) {
    parent
        .command("convert <input>")
        .description("Convert a Markdown file to PDF, DOCX, or Google format")
        .option("-f, --format <format>", `Output format: ${FORMATS.join(", ")}`, "pdf")
        .option("-o, --output <path>", "Output file or directory path")
        .option("-t, --template <name>", "Template name (see: val-x-seal templates list)")
        .option("--theme <name>", "Theme/color set name")
        .option("--config <path>", "Path to config file (default: .val-x-seal.json or ~/.val-x-seal.json)")
        .option("--watermark-text <text>", "Set text watermark (enables watermark)")
        .option("--watermark-image <path>", "Use image as watermark (path or URL)")
        .option("--no-watermark", "Disable watermark")
        .option("--letterhead", "Enable letterhead from config")
        .option("--no-letterhead", "Disable letterhead")
        .option("--sign-placeholders", "Insert signature placeholders (DocuSeal-style)")
        .action(async (input, opts) => {
        const format = opts.format.toLowerCase();
        if (!FORMATS.includes(format)) {
            console.error(chalk.red(`Invalid format: ${opts.format}. Use one of: ${FORMATS.join(", ")}`));
            process.exit(1);
        }
        try {
            const config = await loadConfig(opts.config);
            const inputPath = resolveInputPath(input);
            const outPath = opts.output ?? config.defaultOutputPath;
            const template = opts.template ?? config.template;
            const theme = opts.theme ?? config.theme;
            const watermark = opts.watermarkText !== undefined || opts.watermarkImage !== undefined
                ? { ...config.watermark, enabled: true, type: opts.watermarkImage ? "image" : "text", text: opts.watermarkText, imagePath: opts.watermarkImage?.startsWith("http") ? undefined : opts.watermarkImage, imageUrl: opts.watermarkImage?.startsWith("http") ? opts.watermarkImage : undefined }
                : opts.watermark === false ? { ...config.watermark, enabled: false } : config.watermark;
            const letterheadEnabled = opts.letterhead !== undefined ? opts.letterhead : config.letterhead.enabled;
            const signatureOpts = opts.signPlaceholders ? { ...config.signature, enabled: true, placeholders: true } : config.signature;
            await ensureOutDir(outPath, format);
            switch (format) {
                case "pdf":
                    await convertToPdf(inputPath, outPath, {
                        template,
                        theme,
                        themeColors: config.themeMode === "custom" ? config.themeColors : undefined,
                        customBackground: config.customBackground,
                        watermark,
                        letterhead: { ...config.letterhead, enabled: letterheadEnabled },
                        signature: signatureOpts,
                        ...config.pdf,
                    });
                    break;
                case "docx":
                    await convertToDocx(inputPath, outPath, { template, theme, ...config.docx });
                    break;
                case "slides":
                    await convertToGoogleSlides(inputPath, outPath, { template, theme, ...config.google });
                    break;
                case "sheets":
                    await convertToGoogleSheets(inputPath, outPath, { template, theme, ...config.google });
                    break;
                case "docs":
                    await convertToGoogleDocs(inputPath, outPath, { template, theme, ...config.google });
                    break;
            }
            console.log(chalk.green("Done."));
        }
        catch (e) {
            console.error(chalk.red(e instanceof Error ? e.message : String(e)));
            process.exit(1);
        }
    });
}
//# sourceMappingURL=convert.js.map