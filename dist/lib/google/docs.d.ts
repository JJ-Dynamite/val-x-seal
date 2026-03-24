import type { SealConfig } from "../config.js";
export interface GoogleOptions extends Partial<SealConfig["google"]> {
    template?: string;
    theme?: string;
}
/**
 * Convert Markdown to a new Google Doc.
 * Requires Google API credentials and OAuth.
 */
export declare function convertToGoogleDocs(inputPath: string, _outPath: string, _options?: GoogleOptions): Promise<string>;
//# sourceMappingURL=docs.d.ts.map