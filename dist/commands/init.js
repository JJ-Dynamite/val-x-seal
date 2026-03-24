import chalk from "chalk";
import { execSync } from "child_process";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..", "..");
export function initCommand(parent) {
    parent
        .command("init")
        .description("Create input/ and output/ dirs with category folders; optionally write default config")
        .option("--readme", "Add README.md in each input category")
        .option("--config", "Write .val-x-seal.json with defaults after creating dirs")
        .action((opts) => {
        try {
            let extra = "";
            if (opts.readme)
                extra += " --readme";
            execSync(`node "${join(ROOT, "scripts", "init-input-dirs.js")}"${extra}`, { cwd: ROOT, stdio: "inherit" });
            if (opts.config) {
                execSync(`node "${join(ROOT, "scripts", "generate-default-config.js")}"`, { cwd: ROOT, stdio: "inherit" });
            }
            console.log(chalk.green("Init done."));
        }
        catch (e) {
            if (e instanceof Error && "status" in e) {
                console.error(chalk.red("Run 'npm run build' first if using --config (needs dist/lib/config.js)."));
            }
            throw e;
        }
    });
}
//# sourceMappingURL=init.js.map