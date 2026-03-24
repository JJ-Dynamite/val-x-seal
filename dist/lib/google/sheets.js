import { defaultOutputPath } from "../paths.js";
/**
 * Convert Markdown (tables/lists) to a new Google Sheet.
 * Requires Google API credentials and OAuth.
 */
export async function convertToGoogleSheets(inputPath, _outPath, _options = {}) {
    const dest = defaultOutputPath(inputPath, "sheets");
    throw new Error("Google Sheets export is not implemented yet. " +
        "Configure Google API credentials and use the Sheets API to create a spreadsheet from the Markdown content.");
}
//# sourceMappingURL=sheets.js.map