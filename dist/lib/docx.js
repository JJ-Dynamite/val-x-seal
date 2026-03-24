import { convertMarkdownToDocx } from "@mohtasham/md-to-docx";
import { readFileSync, writeFileSync } from "fs";
import { defaultOutputPath } from "./paths.js";
export async function convertToDocx(inputPath, outPath, options = {}) {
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
//# sourceMappingURL=docx.js.map