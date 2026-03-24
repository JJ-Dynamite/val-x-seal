import chalk from "chalk";
import { listTemplates, listThemes } from "../lib/templates.js";
export function templatesCommand(parent) {
    const templates = parent
        .command("templates")
        .description("List available templates and themes");
    templates
        .command("list")
        .description("List template names")
        .action(() => {
        const names = listTemplates();
        console.log(chalk.cyan("Templates:"));
        names.forEach((n) => console.log(`  - ${n}`));
    });
    templates
        .command("themes")
        .description("List theme/color set names")
        .action(() => {
        const names = listThemes();
        console.log(chalk.cyan("Themes:"));
        names.forEach((n) => console.log(`  - ${n}`));
    });
}
//# sourceMappingURL=templates.js.map