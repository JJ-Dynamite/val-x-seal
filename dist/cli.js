#!/usr/bin/env node
/**
 * val-x seal CLI – Letterhead, watermark, and digital-signature–ready documents from Markdown.
 * For val-x; generally usable. MSF-style: interactive menu when no args, or delegates to command modules.
 */
import { program } from "commander";
import { convertCommand } from "./commands/convert.js";
import { batchCommand } from "./commands/batch.js";
import { configCommand } from "./commands/config.js";
import { initCommand } from "./commands/init.js";
import { generateCommand } from "./commands/generate.js";
import { templatesCommand } from "./commands/templates.js";
import { themeCommand } from "./commands/theme.js";
import { getVersion } from "./lib/version.js";
import { getManual } from "./lib/manual.js";
import { getBanner, runBannerAnimation } from "./lib/banner.js";
import { runInteractive } from "./lib/interactive.js";
program
    .name("val-x-seal")
    .description("Convert Markdown to PDF/DOCX with letterhead, watermark, themes, and signature placeholders (DocuSeal-style). For val-x; generally usable.")
    .version(getVersion())
    .addHelpText("before", () => getBanner())
    .addHelpText("after", getManual());
convertCommand(program);
batchCommand(program);
configCommand(program);
initCommand(program);
generateCommand(program);
templatesCommand(program);
themeCommand(program);
async function main() {
    const args = process.argv.slice(2);
    const isHelp = args.includes("--help") || args.includes("-h") || args[0] === "help";
    if (args.length === 0) {
        await runInteractive(program);
        return;
    }
    if (isHelp) {
        await runBannerAnimation(1800, 120);
    }
    program.parse();
}
main();
//# sourceMappingURL=cli.js.map