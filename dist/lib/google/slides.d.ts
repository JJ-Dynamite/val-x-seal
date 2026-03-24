import type { SealConfig } from "../config.js";
export interface GoogleOptions extends Partial<SealConfig["google"]> {
    template?: string;
    theme?: string;
}
/**
 * Convert Markdown to a new Google Slides presentation.
 * Requires Google API credentials and OAuth (see README).
 */
export declare function convertToGoogleSlides(inputPath: string, _outPath: string, _options?: GoogleOptions): Promise<string>;
//# sourceMappingURL=slides.d.ts.map