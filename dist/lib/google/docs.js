import { defaultOutputPath } from "../paths.js";
/**
 * Convert Markdown to a new Google Doc.
 * Requires Google API credentials and OAuth.
 */
export async function convertToGoogleDocs(inputPath, _outPath, _options = {}) {
    const dest = defaultOutputPath(inputPath, "docs");
    throw new Error("Google Docs export is not implemented yet. " +
        "Configure Google API credentials and use the Docs API to create a document from the Markdown content.");
}
//# sourceMappingURL=docs.js.map