import type { SealConfig } from "./config.js";
/** Resolve input dir (project-relative) */
export declare function getInputDirPath(config: SealConfig): string;
/** Resolve output dir (project-relative) */
export declare function getOutputDirPath(config: SealConfig): string;
/** Ensure input and output roots exist; optionally ensure default category dirs under input */
export declare function ensureInputOutputDirs(config: SealConfig, createDefaultCategories?: boolean): void;
/** List category names: default categories that exist under inputDir, plus any other subdirs */
export declare function listInputCategories(config: SealConfig): string[];
/** List .md files in inputDir/category (basenames only, sorted) */
export declare function listMdInCategory(config: SealConfig, category: string): string[];
/** Full path for an input .md file in a category */
export declare function getInputMdPath(config: SealConfig, category: string, mdBasename: string): string;
/** Output path for converted file: outputDir/category/basename.ext */
export declare function getOutputPathFor(config: SealConfig, category: string, mdBasename: string, format: string): string;
//# sourceMappingURL=input-output-dirs.d.ts.map