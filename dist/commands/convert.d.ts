import type { Command } from "commander";
declare const FORMATS: readonly ["pdf", "docx", "slides", "sheets", "docs"];
export type OutputFormat = (typeof FORMATS)[number];
export declare function convertCommand(parent: Command): void;
export {};
//# sourceMappingURL=convert.d.ts.map