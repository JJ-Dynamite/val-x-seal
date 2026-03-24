import chalk from "chalk";
import { loadConfig } from "../lib/config.js";
import { listThemes } from "../lib/templates.js";
import { DEFAULT_THEME_COLORS_LIGHT, DEFAULT_THEME_COLORS } from "../lib/theme-types.js";
export function themeCommand(parent) {
    const theme = parent
        .command("theme")
        .description("Theme settings: preset/custom, hex colors, custom background (watermark/letterhead)");
    theme
        .command("show")
        .description("Show current theme settings (from config)")
        .option("--config <path>", "Config file path")
        .action(async (opts) => {
        try {
            const config = await loadConfig(opts.config);
            console.log(chalk.cyan("Theme mode:"), config.themeMode);
            console.log(chalk.cyan("Preset theme:"), config.theme);
            console.log(chalk.cyan("Flip colors:"), config.flipColors);
            console.log(chalk.cyan("Colorful mode:"), config.colorfulMode);
            console.log(chalk.cyan("Auto switch theme:"), config.autoSwitchTheme);
            console.log(chalk.cyan("Randomize theme:"), config.randomizeTheme);
            console.log(chalk.cyan("Custom background:"), config.customBackground.enabled ? { size: config.customBackground.size, imagePath: config.customBackground.imagePath, imageUrl: config.customBackground.imageUrl } : "disabled");
            if (config.themeMode === "custom" && config.themeColors) {
                console.log(chalk.cyan("Custom colors (hex):"));
                console.log(JSON.stringify(config.themeColors, null, 2));
            }
        }
        catch (e) {
            console.error(chalk.red(e instanceof Error ? e.message : String(e)));
            process.exit(1);
        }
    });
    theme
        .command("presets")
        .description("List all 187 preset theme names + custom (use with --theme or config)")
        .action(() => {
        const names = listThemes();
        console.log(chalk.cyan("Preset themes:"));
        names.forEach((n) => console.log(`  - ${n}`));
    });
    theme
        .command("colors")
        .description("Show default custom theme colors (hex) you can set in config")
        .option("--light", "Show light default palette")
        .option("--dark", "Show dark default palette")
        .action((opts) => {
        const colors = opts.dark ? DEFAULT_THEME_COLORS : DEFAULT_THEME_COLORS_LIGHT;
        console.log(chalk.cyan("Set themeMode to 'custom' and themeColors in .val-x-seal.json:"));
        console.log(JSON.stringify(colors, null, 2));
    });
}
//# sourceMappingURL=theme.js.map