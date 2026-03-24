# val-x seal

**val-x seal** turns Markdown into PDF and DOCX with **letterhead**, **watermarks**, **theme settings** (preset/custom, hex colors, custom background), and **DocuSeal-style signature placeholders**. Built for val-x; generally usable.

## Install

```bash
npm install -g val-x-seal
# or
npx val-x-seal --help
```

## Commands

| Command | Description |
|--------|-------------|
| **`convert <input>`** | Convert Markdown to PDF or DOCX (with optional letterhead, watermark, themes, signature placeholders) |
| **`config`** | View or edit CLI settings (show, edit, get) |
| **`templates`** | List template and theme preset names |
| **`theme`** | Theme settings: preset/custom, hex colors, custom background |

## Convert options

- **`-f, --format`** – `pdf` (default) or `docx`
- **`-o, --output`** – Output file or directory
- **`-t, --template`** – Template name
- **`--theme <name>`** – Preset theme (e.g. serif, dark)
- **`--watermark-text <text>`** – Enable text watermark
- **`--watermark-image <path>`** – Enable image watermark (path or URL)
- **`--no-watermark`** – Disable watermark
- **`--letterhead`** – Use letterhead from config (header/footer images or HTML)
- **`--no-letterhead`** – Disable letterhead
- **`--sign-placeholders`** – Add signature/date/initial placeholders (DocuSeal-style)
- **`--config <path>`** – Config file (default: `.val-x-seal.json` or `~/.val-x-seal.json`)

## Theme settings (screenshot-style)

Config supports full theme control:

- **Preset vs custom** – `themeMode`: `"preset"` (use named theme) or `"custom"` (use `themeColors`)
- **Hex colors** – `themeColors`: `background`, `main`, `caret`, `error`, `text`, `sub`, `subAlt`, `extraError` (e.g. `#323437`)
- **Custom background** – `customBackground`: `enabled`, `imagePath` or `imageUrl`, `size`: `cover` | `contain` | `max` (for watermark/letterhead-style full-page image)
- **Toggles** – `flipColors`, `colorfulMode`, `autoSwitchTheme`, `randomizeTheme` (`off` | `on` | `favorite` | `light` | `dark` | `auto` | `custom`)

```bash
val-x-seal theme show
val-x-seal theme presets
val-x-seal theme colors --light
val-x-seal theme colors --dark
```

## Watermark

- **Text** – Set in config (`watermark.text`, `watermark.opacity`, `watermark.fontSize`) or CLI: `--watermark-text "CONFIDENTIAL"`
- **Image** – Config: `watermark.type: "image"`, `watermark.imagePath` or `watermark.imageUrl`; or CLI: `--watermark-image /path/to/logo.png`

## Letterhead

- **Header/footer images** – In config set `letterhead.enabled: true` and either:
  - `headerImagePath` / `headerImageUrl`, `footerImagePath` / `footerImageUrl`, or
  - `headerHtml` / `footerHtml` for raw HTML
- Enable on a run: `--letterhead`

## Digital signature (DocuSeal-style)

- **Placeholders** – `--sign-placeholders` appends a signature/date/initials block to the document so recipients know where to sign. For full DocuSeal-like flows (fill, sign, store), use DocuSeal or a signing API; val-x seal provides the document and placeholder layout.

## Config file

Create from defaults:

```bash
val-x-seal config edit --defaults
```

Example (excerpt):

```json
{
  "template": "default",
  "theme": "serif",
  "themeMode": "preset",
  "themeColors": {
    "background": "#ffffff",
    "main": "#007acc",
    "text": "#1a1a1a",
    "sub": "#646669",
    "subAlt": "#e5e5e5",
    "error": "#ca4754",
    "extraError": "#7e2a33",
    "caret": "#007acc"
  },
  "customBackground": { "enabled": false, "size": "cover" },
  "watermark": { "enabled": false, "type": "text", "text": "CONFIDENTIAL", "opacity": 0.15 },
  "letterhead": { "enabled": false },
  "signature": { "enabled": false, "placeholders": false }
}
```

## License

MIT
