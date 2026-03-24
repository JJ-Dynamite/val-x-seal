import { defaultOutputPath } from "../paths.js";
/**
 * Convert Markdown to a new Google Slides presentation.
 * Requires Google API credentials and OAuth (see README).
 */
export async function convertToGoogleSlides(inputPath, _outPath, _options = {}) {
    // Stub: implement with googleapis Slides API
    const dest = defaultOutputPath(inputPath, "slides");
    throw new Error("Google Slides export is not implemented yet. " +
        "Configure Google API credentials and use the Slides API to create a presentation from the Markdown content.");
}
//# sourceMappingURL=slides.js.map