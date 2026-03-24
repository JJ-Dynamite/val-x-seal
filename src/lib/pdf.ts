import { readFileSync, existsSync, writeFileSync, unlinkSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { tmpdir } from "os";
import { randomBytes } from "crypto";
import type { SealConfig } from "./config.js";
import { getThemePath, getTemplatePath } from "./templates.js";
import { defaultOutputPath } from "./paths.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ASSETS = join(__dirname, "..", "..", "assets");

export interface PdfOptions extends Partial<SealConfig["pdf"]> {
  template?: string;
  theme?: string;
  /** Theme colors when themeMode is custom */
  themeColors?: SealConfig["themeColors"];
  watermark?: Partial<SealConfig["watermark"]>;
  letterhead?: Partial<SealConfig["letterhead"]>;
  signature?: Partial<SealConfig["signature"]>;
  customBackground?: Partial<SealConfig["customBackground"]>;
}

export async function convertToPdf(
  inputPath: string,
  outPath: string,
  options: PdfOptions = {}
): Promise<string> {
  const dest = outPath.endsWith(".pdf") ? outPath : defaultOutputPath(inputPath, "pdf");
  const themePath = options.theme ? getThemePath(options.theme) : null;
  const templatePath = options.template ? getTemplatePath(options.template) : null;

  const defaultCssPath = join(ASSETS, "pdf-base.css");
  const stylesheet: string[] = [];
  if (existsSync(defaultCssPath)) stylesheet.push(defaultCssPath);
  let css = "";
  if (themePath) css += readFileSync(themePath, "utf-8");
  if (!stylesheet.length) {
    css =
      `
      body { font-family: ${options.fontFamily ?? "Georgia, serif"}; font-size: ${options.fontSize ?? "12pt"}; line-height: 1.5; color: #1a1a1a; }
      pre { background: #f5f5f5; padding: 0.75rem; border-radius: 4px; }
      blockquote { border-left: 4px solid #ccc; margin-left: 0; padding-left: 1rem; }
    ` + css;
  }

  const w = options.watermark;
  const letterhead = options.letterhead;
  const customBg = options.customBackground;
  const themeColors = options.themeColors;

  if (themeColors) {
    css += `
      :root { --bg: ${themeColors.background}; --main: ${themeColors.main}; --text: ${themeColors.text}; --sub: ${themeColors.sub}; --sub-alt: ${themeColors.subAlt}; --error: ${themeColors.error}; --extra-error: ${themeColors.extraError}; }
      body { background-color: var(--bg); color: var(--text); }
      a { color: var(--main); }
    `;
  }
  if (w?.enabled && w.type === "text" && w.text) {
    const opacity = w.opacity ?? 0.15;
    const escaped = w.text.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
    css += `
      body { position: relative; }
      body::before { content: "${escaped}"; position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; font-size: ${w.fontSize ?? 48}pt; opacity: ${opacity}; transform: rotate(-25deg); color: #666; pointer-events: none; z-index: 9999; white-space: nowrap; }
    `;
  }
  if (w?.enabled && w.type === "image" && (w.imagePath || w.imageUrl)) {
    const src = w.imageUrl ?? (w.imagePath ? `file://${w.imagePath}` : "");
    const opacity = w.opacity ?? 0.15;
    css += `
      body { position: relative; }
      body::after { content: ""; position: fixed; inset: 0; background-image: url(${src}); background-repeat: no-repeat; background-position: center; background-size: 40%; opacity: ${opacity}; pointer-events: none; z-index: 9999; }
    `;
  }
  if (customBg?.enabled && (customBg.imagePath || customBg.imageUrl)) {
    const src = customBg.imageUrl ?? (customBg.imagePath ? `file://${customBg.imagePath}` : "");
    css += ` body { background-image: url(${src}); background-size: ${customBg.size ?? "cover"}; background-position: center; background-repeat: no-repeat; } `;
  }

  let headerTemplate = options.headerTemplate ?? "<div></div>";
  let footerTemplate = options.footerTemplate ?? "<div style='font-size:9px;text-align:center;width:100%;'><span class='pageNumber'></span> / <span class='totalPages'></span></div>";
  if (letterhead?.enabled) {
    if (letterhead.headerHtml) headerTemplate = letterhead.headerHtml;
    else if (letterhead.headerImageUrl) headerTemplate = `<div style="text-align:center;"><img src="${letterhead.headerImageUrl}" style="max-width:100%;height:auto;max-height:60px;" /></div>`;
    else if (letterhead.headerImagePath) headerTemplate = `<div style="text-align:center;"><img src="file://${letterhead.headerImagePath}" style="max-width:100%;height:auto;max-height:60px;" /></div>`;
    if (letterhead.footerHtml) footerTemplate = letterhead.footerHtml;
    else if (letterhead.footerImageUrl) footerTemplate = `<div style="text-align:center;"><img src="${letterhead.footerImageUrl}" style="max-width:100%;height:auto;max-height:40px;" /></div>`;
    else if (letterhead.footerImagePath) footerTemplate = `<div style="text-align:center;"><img src="file://${letterhead.footerImagePath}" style="max-width:100%;height:auto;max-height:40px;" /></div>`;
  }

  const margin = options.margin ?? "20mm";
  const pdfOptions = {
    dest,
    stylesheet,
    css,
    body_class: templatePath ? [`template-${options.template}`] : [],
    pdf_options: {
      format: (options.format ?? "A4").toLowerCase() as "a4" | "letter",
      margin: { top: margin, right: margin, bottom: margin, left: margin },
      printBackground: options.printBackground ?? true,
      displayHeaderFooter: options.displayHeaderFooter ?? true,
      headerTemplate,
      footerTemplate,
      scale: options.scale ?? 1,
    },
  };

  const mod = await import("md-to-pdf") as { mdToPdf: (input: { path: string }, config?: Record<string, unknown>) => Promise<{ filename?: string }> };
  let sourcePath = inputPath;
  let tempPath: string | null = null;
  if (options.signature?.placeholders) {
    const raw = readFileSync(inputPath, "utf-8");
    const block = `

---
*DocuSeal-style signature placeholders – sign in your PDF viewer or re-export with val-x-seal after signing.*

| **Signature** | ________________ | **Date** | ________________ |
| **Initials**  | ________________ |
`;
    tempPath = join(tmpdir(), `val-x-seal-${randomBytes(6).toString("hex")}.md`);
    writeFileSync(tempPath, raw + block);
    sourcePath = tempPath;
  }
  try {
    await mod.mdToPdf({ path: sourcePath }, pdfOptions as Record<string, unknown>);
  } finally {
    if (tempPath && existsSync(tempPath)) unlinkSync(tempPath);
  }
  return dest;
}
