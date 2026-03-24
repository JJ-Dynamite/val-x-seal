# Scripts (init & generate)

Scripts used by `val-x-seal init` and `val-x-seal generate`. Prefer the CLI; npm scripts remain for CI or direct use.

## Recommended usage (CLI)

```bash
# Project setup: create input/output dirs and optional config
val-x-seal init [--readme] [--config]

# Generate assets
val-x-seal generate templates [--overwrite] [--input-dir input]
val-x-seal generate themes          # 187 CSS + themes.json (run after npm run build)
val-x-seal generate theme-list [--md]
```

Interactive menu: **[2] Config → init** for setup; **[6] Generate** for templates | themes | theme-list.

## Script reference

| Script                     | CLI / menu              | Purpose                          |
|----------------------------|--------------------------|----------------------------------|
| init-input-dirs.js         | `val-x-seal init`        | input/, output/, category dirs   |
| generate-default-config.js | `val-x-seal init --config` | .val-x-seal.json with defaults |
| generate-templates.js      | `val-x-seal generate templates` | Company doc .md (all categories & departments) |
| generate-themes.js         | `val-x-seal generate themes` | 187 theme CSS in themes/   |
| generate-theme-list.js     | `val-x-seal generate theme-list` | themes/themes.json, optional THEMES.md |

## npm scripts (optional)

```bash
npm run build
npm run init-input                # dirs only
npm run generate-templates        # [--overwrite] [--input-dir name]
npm run generate-themes
npm run generate-theme-list       # node scripts/generate-theme-list.js --md for THEMES.md
npm run generate-default-config   # [--path .val-x-seal.json]
```

## Design (FAANG-style)

- **Single responsibility**: `init` = project setup (dirs + optional config); `generate` = content/assets (templates, themes, theme-list).
- **No duplicate entry points**: Init and default config live under `init` and Config → init; generators are under `generate` and menu [6] Generate (3 choices only).
- **Scriptable**: All flows are available as subcommands for automation and CI.
