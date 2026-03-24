import type { ThemeColors, CustomBackground, RandomizeThemeMode, WatermarkConfig, LetterheadConfig, SignatureConfig } from "./theme-types.js";
export interface SealConfig {
    template: string;
    theme: string;
    /** "preset" | "custom" */
    themeMode: "preset" | "custom";
    /** Used when themeMode is "custom" (hex colors) */
    themeColors?: ThemeColors;
    /** Custom background (watermark/letterhead-style full page) */
    customBackground: CustomBackground;
    /** Flip typed vs future text colors (contrast) */
    flipColors: boolean;
    /** Use main color for accents (colorful mode) */
    colorfulMode: boolean;
    /** Auto light/dark by system */
    autoSwitchTheme: boolean;
    /** Randomize theme after action */
    randomizeTheme: RandomizeThemeMode;
    defaultOutputPath: string;
    /** Root directory for .md sources (contains slides/, sheets/, docs/, books/, ...) */
    inputDir: string;
    /** Root directory for converted output (mirrors inputDir structure) */
    outputDir: string;
    watermark: WatermarkConfig;
    letterhead: LetterheadConfig;
    signature: SignatureConfig;
    /** PDF-specific (md-to-pdf / Puppeteer) */
    pdf: {
        format: "A4" | "Letter";
        margin: string;
        scale: number;
        printBackground: boolean;
        displayHeaderFooter: boolean;
        headerTemplate: string;
        footerTemplate: string;
        fontFamily: string;
        fontSize: string;
    };
    docx: {
        fontFamily: string;
        fontSize: number;
        margins: {
            top: number;
            right: number;
            bottom: number;
            left: number;
        };
    };
    google: {
        titleFromFrontmatter: boolean;
        folderId?: string;
    };
    appearance: {
        codeBlockStyle: "highlight" | "plain" | "border";
        blockquoteStyle: "bar" | "italic" | "box";
        linkStyle: "underline" | "colored" | "both";
    };
    input: {
        removeFrontMatterInOutput: boolean;
        parseTables: boolean;
        parseTaskLists: boolean;
    };
}
/** Backward compat alias */
export type MdToProConfig = SealConfig;
export declare const DEFAULT_CONFIG: SealConfig;
export declare function getDefaultConfig(): SealConfig;
export declare function loadConfig(explicitPath?: string): Promise<SealConfig>;
/** Resolve effective theme colors (for PDF/DOCX): preset uses theme CSS; custom uses themeColors or light default */
export declare function getEffectiveThemeColors(config: SealConfig): ThemeColors;
//# sourceMappingURL=config.d.ts.map