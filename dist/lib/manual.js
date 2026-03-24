/**
 * Detailed manual text for -h / --help
 */
export function getManual() {
    return `

DETAILED MANUAL
  val-x-seal converts Markdown to PDF/DOCX with letterhead, watermarks,
  187 preset themes (fonts + colors), and DocuSeal-style signature placeholders.
  Config: .val-x-seal.json (project) or ~/.val-x-seal.json (user).

  Run with no arguments for an interactive (MSF-style) menu to select command and options.
  Menu: [1] Convert  [2] Config  [3] Templates  [4] Theme  [5] Help  [6] Generate  [7] Document wizard  [0] Exit.
  With arguments, use commands and options as below.

INPUT / OUTPUT DIRS (interactive convert)
  Config: inputDir (default "input"), outputDir (default "output").
  Put .md files in input/<category>/ (e.g. input/slides/, input/docs/, input/invoice/, …).
  Use [2] Config → init to create input/output dirs; use [6] Generate → templates for static .md, or [7] Document wizard for interactive docs.
  Interactive Convert: select category → select file(s) or [All] → select format → files are
  written to output/<category>/ with the same base name (e.g. output/slides/readme.pdf).
  Default categories: slides, sheets, docs, books, offer-letters, project-tech-proposal, project-budget-proposal, invoice; any other subdirs under input/ are listed too.

DOCUMENT WIZARD (interactive [7])
  Generates company documents by asking for fields, then writes input/<category>/<file>.md (and optionally converts to PDF).
  Flow: (1) Select Department → (2) Select sub-category (12 per department) → (3) Answer fields → save .md → optional PDF.
  Departments (7): Operations, Engineering, Marketing & PR, Finance & Legal, Founder/Director, Product, HR.
  Each department has 12 sub-categories. Examples: Finance & Legal → Invoice, Quote, Contract, NDA, …; HR → Offer letter, Employment contract, Performance review, …; Product → Project tech proposal, Project budget proposal, Product spec, PRD, …; Engineering → Project tech proposal, Technical spec, Runbook, …; etc.
  Sub-category triggers: Invoice/Quote → invoice wizard (items, prices, offer). Offer letter → offer-letter wizard. Project tech proposal / Technical spec → project-tech-proposal wizard. Project budget proposal → project-budget-proposal wizard. All others → generic doc (title, summary, body).
  Wizard fields: Invoice → company, bill to, invoice #, date, items (name, qty, unit price, current price, offer), payment terms. Offer letter → candidate, position, start date, compensation, reporting to, role summary. Project tech proposal → project name, author, objective, scope, tech stack, timeline, budget. Project budget proposal → project name, period, line items (name, qty, unit cost). Generic → title, summary, body.

DEPARTMENTS (7; 12 sub-categories each)
  • Operations: SOP, Vendor agreement, Procurement request, Inventory sheet, Facility request, Incident report, Risk register, Business continuity, Runbook, Audit log, Compliance report, Capacity plan.
  • Engineering: Project tech proposal, Technical spec, Architecture decision, API spec, Runbook, Incident postmortem, Security review, Dependency audit, Sprint retro, Code review checklist, Deployment runbook, Capacity plan.
  • Marketing & PR: Press release, Campaign brief, Brand guide, Social calendar, Content brief, Influencer contract, Event brief, Crisis comms, Media kit, Competitor brief, Campaign report, Launch comms.
  • Finance & Legal: Invoice, Quote, Contract, NDA, Budget approval, Expense report, Payment terms, Tax form, Audit memo, Legal hold, Compliance check, Payment reminder.
  • Founder/Director: Board report, Strategy doc, Investor update, Cap table summary, Advisory agreement, Meeting minutes, Decision log, OKR review, Annual plan, Fundraising brief, Exit brief, Governance memo.
  • Product: Project tech proposal, Project budget proposal, Product spec, PRD, Roadmap, Feature brief, Release notes, Backlog prioritization, Stakeholder update, Beta feedback, Product metrics, Launch checklist.
  • HR: Offer letter, Employment contract, Performance review, Leave request, Job description, Onboarding checklist, Exit checklist, Training record, Policy acknowledgment, Timesheet, Recruitment brief, Compensation letter.

DEPARTMENTS (all wizards and templates use these 7; 12 sub-categories each)
  • Operations
  • Engineering
  • Marketing & PR
  • Finance & Legal
  • Founder/Director
  • Product
  • HR

FILES / DOCUMENTS THE SYSTEM CAN GENERATE
  By category (input/<category>/). Use [6] Generate → templates for static .md, or [7] Document wizard for interactive (asks fields, then writes .md and optionally PDF).

  Category                  | Generated files (generate-templates)     | Document wizard (interactive)
  --------------------------|------------------------------------------|----------------------------------
  invoice                   | operations.md, engineering.md,          | Invoice: items, unit price,
                            | marketing-pr.md, finance-legal.md,      | current price, offer → .md + optional PDF
                            | founder-director.md, product.md         |
  offer-letters             | (same 7 departments)                    | Offer letter: candidate, position,
                            |                                         | compensation, etc. → .md + optional PDF
  project-tech-proposal     | (same 7 departments)                    | Project tech proposal: objective,
                            |                                         | scope, tech stack, timeline → .md + optional PDF
  project-budget-proposal   | (same 7 departments)                    | Project budget: line items
                            |                                         | (name, qty, unit cost) → .md + optional PDF
  docs                      | (generic)                               | Generic doc: title, summary, body
                            |                                         | (from any department’s other sub-categories)
  slides                    | template.md                             | (use Convert or batch on template.md)
  sheets                    | template.md                             |
  docs                      | template.md                             |
  books                     | template.md                             |

  All of the above can be converted to PDF/DOCX via [1] Convert or: val-x-seal batch -c <category> -f pdf.

COMMANDS
  convert <input>     Convert Markdown to PDF, DOCX, or Google format
  batch                Convert all .md in input dir to output dir (optionally -c category, -f format)
  config               View or edit CLI settings (show | edit | get | init)
  init                 Create input/output dirs; optional --readme, --config
  generate <type>      Generate assets: templates | themes | theme-list (--overwrite, --md, --input-dir)
  templates            List templates and theme names
  theme                Show theme settings, list presets, or custom colors

CONVERT
  val-x-seal convert <file> [options]
  Options:
    -f, --format <format>     pdf | docx | slides | sheets | docs (default: pdf)
    -o, --output <path>       Output file or directory
    -t, --template <name>     Template (default, academic, minimal, report)
    --theme <name>            Theme: 187 presets (e.g. serif, dracula, nord_dark) or custom
    --config <path>           Config file path
    --watermark-text <text>   Text watermark (enables watermark)
    --watermark-image <path>  Image watermark (path or URL)
    --no-watermark            Disable watermark
    --letterhead              Enable letterhead from config
    --no-letterhead           Disable letterhead
    --sign-placeholders       Insert signature/date/initials placeholders

BATCH (input dir → output dir, no interactive menu)
  val-x-seal batch [options]
  Converts all .md under input/<category>/ to output/<category>/ with same base name.
  Options: -c, --category <name>  Only this category (default: all)
           -f, --format <format>  pdf | docx | slides | sheets | docs (default: pdf)
           --theme <name>  --watermark-text <text>  --letterhead  --sign-placeholders
  Example: val-x-seal batch -c slides -f pdf --theme serif

CONFIG
  config show                 Print merged config (defaults + user file)
  config edit [--path <p>]     Create or open config file
  config edit --defaults      Write default config to file
  config get <key>            Get one value (e.g. pdf.format, theme, watermark.enabled)
  Init (input/output dirs + optional config) is in menu [2] Config → init, or run: val-x-seal init [--readme] [--config]

INIT (project setup)
  val-x-seal init [--readme] [--config]
  Creates input/, output/, and category dirs. --readme adds README.md per category; --config writes .val-x-seal.json.
  Also available from menu [2] Config → init.

GENERATE (assets)
  val-x-seal generate templates [--overwrite] [--input-dir <dir>]   Company doc .md in input/<category>/
  val-x-seal generate themes                                     187 theme CSS + themes.json (run after build)
  val-x-seal generate theme-list [--md]                          themes/themes.json only; --md adds THEMES.md
  Also available from menu [6] Generate.

TEMPLATES
  templates list              List template names
  templates themes            List all theme names (187 presets + custom + local themes/*.css)

THEME
  theme show                  Show current theme mode, preset, and custom colors if set
  theme presets               List 187 preset theme names
  theme colors [--light|--dark]  Show default custom theme colors (hex) for config

THEMES (187 presets)
  Each preset is a CSS file in themes/ with fonts and colors. Examples:
  • Document: default, serif, sans, mono, academic, minimal, report, sepia, paper, cream
  • Dark: dracula, nord_dark, gruvbox_dark, one_dark, tokyo_night, monokai, vscode_dark
  • Light: nord_light, github_light, serika_light, solarized_light, tokyo_day
  • Atelier: atelier_cave_light/dark, atelier_dune_light/dark, atelier_forest_light/dark, etc.
  Fonts: serif (Source Serif, Noto Serif, Georgia), sans (system-ui, Segoe UI, Roboto), mono (Cascadia Code, Menlo).
  Custom: Set themeMode "custom" and themeColors (background, main, text, sub, etc.) in config.

WATERMARK
  Config: watermark.enabled, .type (text|image), .text, .imagePath/.imageUrl, .opacity, .fontSize.
  CLI overrides: --watermark-text "DRAFT", --watermark-image path-or-url, --no-watermark.

LETTERHEAD
  Config: letterhead.enabled, headerImagePath/headerImageUrl, footerImagePath/footerImageUrl,
  or headerHtml/footerHtml. CLI: --letterhead, --no-letterhead.

SIGNATURE PLACEHOLDERS
  --sign-placeholders appends a signature/date/initials block to the Markdown before conversion.
  Config: signature.enabled, signature.placeholders, signature.fields (id, type, x, y, width, height).

CONFIG FILE (.val-x-seal.json)
  Main keys: template, theme, themeMode, themeColors, customBackground, inputDir, outputDir,
  watermark, letterhead, signature, defaultOutputPath, pdf (format, margin, scale, fontFamily, fontSize), docx, google.

EXAMPLES
  val-x-seal convert doc.md -o out.pdf
  val-x-seal convert doc.md -f docx -o out.docx --theme nord_dark
  val-x-seal convert doc.md --theme serif --watermark-text "CONFIDENTIAL" --letterhead
  val-x-seal convert doc.md --sign-placeholders
  val-x-seal init --readme --config
  val-x-seal generate templates --overwrite
  val-x-seal generate themes
  val-x-seal theme presets
  val-x-seal theme colors --dark
  val-x-seal config show
  val-x-seal config edit --defaults
`;
}
//# sourceMappingURL=manual.js.map