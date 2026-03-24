import type { SealConfig } from "./config.js";
export interface DocxOptions extends Partial<SealConfig["docx"]> {
    template?: string;
    theme?: string;
}
export declare function convertToDocx(inputPath: string, outPath: string, options?: DocxOptions): Promise<string>;
//# sourceMappingURL=docx.d.ts.map