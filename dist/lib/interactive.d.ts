/**
 * MSF-style interactive menu when running val-x-seal with no arguments.
 * Convert uses input dir / output dir: select category → .md files → format → output with clean dir alignment.
 */
import * as readline from "readline";
export declare function createRl(): readline.Interface;
export declare function runBannerThenMenu(): Promise<void>;
/** Show main menu and return choice: "1" | "2" | "3" | "4" | "5" | "6" | "0" */
export declare function showMainMenu(rl: readline.Interface): Promise<string>;
/** Convert flow: input dir → select category → select .md → select format → convert to output dir. Returns argv for single-file fallback, or "converted" when batch done. */
export declare function runConvertFlow(rl: readline.Interface): Promise<string[] | "converted">;
/** Build argv for config command */
export declare function runConfigFlow(rl: readline.Interface): Promise<string[] | "ran">;
/** Build argv for templates command */
export declare function runTemplatesFlow(rl: readline.Interface): Promise<string[]>;
/** Build argv for theme command */
export declare function runThemeFlow(rl: readline.Interface): Promise<string[]>;
/** Run a generator: templates | themes | theme-list. Returns "ran". */
export declare function runGeneratorsFlow(rl: readline.Interface): Promise<string[] | "ran">;
/** Run interactive loop: menu → build argv → parseAsync. Exits after running one command. */
export declare function runInteractive(program: {
    parseAsync: (argv?: string[]) => Promise<unknown>;
    outputHelp: () => void;
}): Promise<void>;
//# sourceMappingURL=interactive.d.ts.map