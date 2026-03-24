import type { SealConfig } from "./config.js";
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
export declare function convertToPdf(inputPath: string, outPath: string, options?: PdfOptions): Promise<string>;
//# sourceMappingURL=pdf.d.ts.map