import { convertMarkdownToDocx } from "@mohtasham/md-to-docx";
import { readFileSync, writeFileSync } from "fs";
import type { SealConfig } from "./config.js";
import { defaultOutputPath } from "./paths.js";

export interface DocxOptions extends Partial<SealConfig["docx"]> {
  template?: string;
  theme?: string;
}

export async function convertToDocx(
  inputPath: string,
  outPath: string,
  options: DocxOptions = {}
): Promise<string> {
  const dest = outPath.endsWith(".docx") ? outPath : defaultOutputPath(inputPath, "docx");
  const markdown = readFileSync(inputPath, "utf-8");
  const blob = await convertMarkdownToDocx(markdown, {
    documentType: "document",
    style: {
      fontFamily: options.fontFamily ?? "Calibri",
      paragraphSize: options.fontSize ?? 11,
      heading1Size: 22,
      heading2Size: 18,
      heading3Size: 16,
      paragraphAlignment: "JUSTIFIED",
    },
  });
  const buf = Buffer.from(await blob.arrayBuffer());
  writeFileSync(dest, buf);
  return dest;
}
