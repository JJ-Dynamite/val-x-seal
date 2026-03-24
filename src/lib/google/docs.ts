import type { SealConfig } from "../config.js";
import { defaultOutputPath } from "../paths.js";

export interface GoogleOptions extends Partial<SealConfig["google"]> {
  template?: string;
  theme?: string;
}

/**
 * Convert Markdown to a new Google Doc.
 * Requires Google API credentials and OAuth.
 */
export async function convertToGoogleDocs(
  inputPath: string,
  _outPath: string,
  _options: GoogleOptions = {}
): Promise<string> {
  const dest = defaultOutputPath(inputPath, "docs");
  throw new Error(
    "Google Docs export is not implemented yet. " +
      "Configure Google API credentials and use the Docs API to create a document from the Markdown content."
  );
}
