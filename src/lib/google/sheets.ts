import type { SealConfig } from "../config.js";
import { defaultOutputPath } from "../paths.js";

export interface GoogleOptions extends Partial<SealConfig["google"]> {
  template?: string;
  theme?: string;
}

/**
 * Convert Markdown (tables/lists) to a new Google Sheet.
 * Requires Google API credentials and OAuth.
 */
export async function convertToGoogleSheets(
  inputPath: string,
  _outPath: string,
  _options: GoogleOptions = {}
): Promise<string> {
  const dest = defaultOutputPath(inputPath, "sheets");
  throw new Error(
    "Google Sheets export is not implemented yet. " +
      "Configure Google API credentials and use the Sheets API to create a spreadsheet from the Markdown content."
  );
}
