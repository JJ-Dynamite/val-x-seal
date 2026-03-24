import type { SealConfig } from "../config.js";
export interface GoogleOptions extends Partial<SealConfig["google"]> {
    template?: string;
    theme?: string;
}
/**
 * Convert Markdown (tables/lists) to a new Google Sheet.
 * Requires Google API credentials and OAuth.
 */
export declare function convertToGoogleSheets(inputPath: string, _outPath: string, _options?: GoogleOptions): Promise<string>;
//# sourceMappingURL=sheets.d.ts.map