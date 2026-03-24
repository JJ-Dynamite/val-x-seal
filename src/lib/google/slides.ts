import type { SealConfig } from "../config.js";
import { defaultOutputPath } from "../paths.js";

export interface GoogleOptions extends Partial<SealConfig["google"]> {
  template?: string;
  theme?: string;
}

/**
 * Convert Markdown to a new Google Slides presentation.
 * Requires Google API credentials and OAuth (see README).
 */
export async function convertToGoogleSlides(
  inputPath: string,
  _outPath: string,
  _options: GoogleOptions = {}
): Promise<string> {
  // Stub: implement with googleapis Slides API
  const dest = defaultOutputPath(inputPath, "slides");
  throw new Error(
    "Google Slides export is not implemented yet. " +
      "Configure Google API credentials and use the Slides API to create a presentation from the Markdown content."
  );
}
