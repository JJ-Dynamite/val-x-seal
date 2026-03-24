import chalk from "chalk";
import { readFileSync, writeFileSync, existsSync } from "fs";
import { homedir } from "os";
import { join } from "path";
import { getDefaultConfig } from "../lib/config.js";
const DEFAULT_CONFIG_PATH = join(homedir(), ".val-x-seal.json");
const LOCAL_CONFIG_PATH = ".val-x-seal.json";
export function configCommand(parent) {
    const config = parent
        .command("config")
        .description("View or edit CLI settings (template, theme, watermark, letterhead, fonts, etc.)");
    config
        .command("show")
        .description("Show current config (merged defaults + user file)")
        .option("--config <path>", "Config file path")
        .action((opts) => {
        try {
            const path = opts.config ?? (existsSync(LOCAL_CONFIG_PATH) ? LOCAL_CONFIG_PATH : DEFAULT_CONFIG_PATH);
            const merged = getDefaultConfig();
            if (existsSync(path)) {
                const user = JSON.parse(readFileSync(path, "utf-8"));
                Object.assign(merged, user);
            }
            console.log(JSON.stringify(merged, null, 2));
        }
        catch (e) {
            console.error(chalk.red(e instanceof Error ? e.message : String(e)));
            process.exit(1);
        }
    });
    config
        .command("edit")
        .description("Open config file in editor or create default at --path")
        .option("--path <path>", "Config file to create/edit", DEFAULT_CONFIG_PATH)
        .option("--defaults", "Write default config to file and exit")
        .action((opts) => {
        try {
            const def = getDefaultConfig();
            if (opts.defaults) {
                writeFileSync(opts.path, JSON.stringify(def, null, 2));
                console.log(chalk.green(`Wrote default config to ${opts.path}`));
                return;
            }
            if (!existsSync(opts.path)) {
                writeFileSync(opts.path, JSON.stringify(def, null, 2));
                console.log(chalk.green(`Created ${opts.path} with defaults. Edit it and run again.`));
            }
            else {
                console.log(chalk.cyan(`Edit: ${opts.path}`));
            }
        }
        catch (e) {
            console.error(chalk.red(e instanceof Error ? e.message : String(e)));
            process.exit(1);
        }
    });
    config
        .command("get <key>")
        .description("Get a single config value (dot path, e.g. pdf.format)")
        .action((key) => {
        try {
            const merged = getDefaultConfig();
            const path = existsSync(LOCAL_CONFIG_PATH) ? LOCAL_CONFIG_PATH : DEFAULT_CONFIG_PATH;
            if (existsSync(path)) {
                const user = JSON.parse(readFileSync(path, "utf-8"));
                Object.assign(merged, user);
            }
            const value = key.split(".").reduce((o, k) => o?.[k], merged);
            console.log(JSON.stringify(value));
        }
        catch (e) {
            console.error(chalk.red(e instanceof Error ? e.message : String(e)));
            process.exit(1);
        }
    });
}
//# sourceMappingURL=config.js.map