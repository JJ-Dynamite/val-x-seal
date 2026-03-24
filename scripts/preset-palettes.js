/**
 * Palette definitions for 187 preset themes. Each palette has:
 * background, text, main (accent/links), sub (muted), preBg (code block), border, fontFamily
 * fontFamily: "serif" | "sans" | "mono"
 */
const FONTS = {
  serif: '"Source Serif 4", "Noto Serif", Georgia, serif',
  sans: 'system-ui, "Segoe UI", Roboto, "Helvetica Neue", sans-serif',
  mono: 'ui-monospace, "Cascadia Code", "Source Code Pro", Menlo, monospace',
};

function p(bg, text, main, sub, preBg, border, font = "sans") {
  return { background: bg, text, main, sub, preBg, border, fontFamily: FONTS[font] || FONTS.sans };
}

const basePalettes = {
  default: p("#ffffff", "#1a1a1a", "#0066cc", "#555", "#f5f5f5", "#ddd"),
  serif: p("#fffef9", "#1a1a1a", "#0066cc", "#444", "#f8f8f8", "#ddd", "serif"),
  sans: p("#ffffff", "#1a1a1a", "#007acc", "#646669", "#f0f0f0", "#e0e0e0"),
  mono: p("#1e1e1e", "#d4d4d4", "#569cd6", "#9cdcfe", "#252526", "#3c3c3c", "mono"),
  dark: p("#1a1a1a", "#e0e0e0", "#58a6ff", "#8b949e", "#2d2d2d", "#404040"),
  sepia: p("#f4ecd8", "#5b4636", "#704214", "#8b7355", "#e8dfd0", "#c4b59a", "serif"),
  high_contrast: p("#ffffff", "#000000", "#0066cc", "#333", "#e0e0e0", "#000"),
  academic: p("#fffef9", "#1a1a1a", "#0d47a1", "#37474f", "#eceff1", "#cfd8dc", "serif"),
  minimal: p("#ffffff", "#212121", "#424242", "#757575", "#fafafa", "#e0e0e0"),
  report: p("#ffffff", "#1a1a1a", "#1565c0", "#455a64", "#eceff1", "#b0bec5", "serif"),
  dracula: p("#282a36", "#f8f8f2", "#bd93f9", "#6272a4", "#44475a", "#6272a4"),
  nord_dark: p("#2e3440", "#d8dee9", "#88c0d0", "#4c566a", "#3b4252", "#4c566a"),
  nord_light: p("#eceff4", "#2e3440", "#5e81ac", "#4c566a", "#d8dee9", "#d8dee9"),
  gruvbox_dark: p("#282828", "#ebdbb2", "#fe8019", "#928374", "#3c3836", "#504945"),
  gruvbox_light: p("#fbf1c7", "#3c3836", "#b57614", "#7c6f64", "#ebdbb2", "#d5c4a1"),
  solarized_dark: p("#002b36", "#839496", "#268bd2", "#586e75", "#073642", "#586e75"),
  solarized_light: p("#fdf6e3", "#657b83", "#268bd2", "#93a1a1", "#eee8d5", "#93a1a1"),
  github_light: p("#ffffff", "#24292f", "#0969da", "#656d76", "#f6f8fa", "#d0d7de"),
  github_dark: p("#0d1117", "#c9d1d9", "#58a6ff", "#8b949e", "#161b22", "#30363d"),
  one_dark: p("#282c34", "#abb2bf", "#61afef", "#5c6370", "#21252b", "#5c6370"),
  one_light: p("#fafafa", "#383a42", "#0184bc", "#a0a1a7", "#f0f0f0", "#e5e5e6"),
  tokyo_night: p("#1a1b26", "#a9b1d6", "#7aa2f7", "#565f89", "#24283b", "#414868"),
  tokyo_day: p("#e9e9ec", "#343b58", "#34548a", "#9699a3", "#d5d6db", "#cbccd1"),
  ayu_dark: p("#0a0e14", "#b3b1ad", "#39bae6", "#626a73", "#0d1017", "#3d434b"),
  ayu_light: p("#fafafa", "#575f66", "#0099cc", "#828c99", "#f0f0f0", "#e6e6e6"),
  serika_dark: p("#323437", "#d1d0c5", "#e2b714", "#646669", "#2c2e31", "#646669"),
  serika_light: p("#e3e2e0", "#323437", "#e2b714", "#646669", "#d1d0c5", "#b7b6b4"),
  palenight: p("#292d3e", "#a6accd", "#89ddff", "#676e95", "#1e2132", "#434758"),
  oceanic_next: p("#1b2b34", "#cdd3de", "#6699cc", "#65737e", "#343d46", "#4f5b66"),
  cobalt: p("#002240", "#ffffff", "#ffc600", "#0088ff", "#001425", "#00346e"),
  monokai: p("#272822", "#f8f8f2", "#a6e22e", "#75715e", "#3e3d32", "#49483e"),
  zenburn: p("#3f3f3f", "#dcdccc", "#8cd0d3", "#709080", "#2d2d2d", "#5a5a4a"),
  material: p("#263238", "#eceff1", "#80cbc4", "#546e7a", "#1e272c", "#455a64"),
  vscode_dark: p("#1e1e1e", "#d4d4d4", "#569cd6", "#9cdcfe", "#252526", "#3c3c3c"),
  vscode_light: p("#ffffff", "#000000", "#0451a5", "#6a737d", "#f3f3f3", "#e0e0e0"),
  sublime: p("#232323", "#f8f8f2", "#66d9ef", "#75715e", "#2a2a2a", "#49483e"),
  synthwave: p("#2b213a", "#f92fad", "#f92fad", "#b893ce", "#241734", "#7e5f9e"),
  catppuccin: p("#1e1e2e", "#cdd6f4", "#cba6f7", "#6c7086", "#313244", "#45475a"),
  ashes: p("#1c2023", "#c7ccd1", "#c7ae95", "#565e65", "#232a2e", "#3d4449"),
  atelier_cave_dark: p("#19171c", "#8b8792", "#955ae7", "#655f6d", "#26232a", "#585260"),
  atelier_cave_light: p("#efecf4", "#585260", "#576ddb", "#7e7887", "#e2dfe7", "#8b8792"),
  atelier_dune_dark: p("#20201d", "#a6a28c", "#6684e1", "#6e6b5e", "#292824", "#7d7a68"),
  atelier_dune_light: p("#fefbec", "#6e6b5e", "#1fad83", "#999580", "#e8e4cf", "#a6a28c"),
  atelier_estuary_dark: p("#22221b", "#929181", "#5fad35", "#6c6b5a", "#302f27", "#5c5b4f"),
  atelier_estuary_light: p("#f4f3ec", "#5c5b4f", "#7d9726", "#878573", "#e7e6df", "#929181"),
  atelier_forest_dark: p("#1b1918", "#a8a19f", "#1d969b", "#766e6b", "#2c2421", "#68615e"),
  atelier_forest_light: p("#f1efee", "#68615e", "#1d969b", "#9c9491", "#e6e2e0", "#a8a19f"),
  atelier_heath_dark: p("#1b181b", "#b8b8b8", "#7b59c0", "#776977", "#292329", "#695d69"),
  atelier_heath_light: p("#f7f3f7", "#695d69", "#8b56a3", "#9e8f9e", "#e8e4e8", "#b8b8b8"),
  atelier_lakeside_dark: p("#161b1d", "#8ca2b2", "#257fad", "#527f8f", "#1f292e", "#5a6d7a"),
  atelier_lakeside_light: p("#ebf8ff", "#516d7b", "#257fad", "#7195a8", "#c1e4f6", "#7ea2b4"),
  atelier_plateau_dark: p("#1b1818", "#8a8585", "#8464c4", "#655d5d", "#292424", "#585050"),
  atelier_plateau_light: p("#f4ecec", "#585050", "#7272ca", "#8a8585", "#e7dfdf", "#8a8585"),
  atelier_savanna_dark: p("#171c19", "#87928a", "#478c90", "#5f6d64", "#232a25", "#526057"),
  atelier_savanna_light: p("#ecf4ee", "#526057", "#478c90", "#78877d", "#dfe6e1", "#87928a"),
  atelier_seaside_dark: p("#131513", "#8ca68c", "#29a329", "#5e6e5e", "#242924", "#687d68"),
  atelier_seaside_light: p("#f4fbf4", "#5e6e5e", "#29a329", "#809980", "#e0e8e0", "#8ca68c"),
  atelier_sulphurpool_dark: p("#202746", "#979db4", "#3d8fd1", "#6b7394", "#293256", "#5e6687"),
  atelier_sulphurpool_light: p("#f5f7ff", "#5e6687", "#3d8fd1", "#898ea4", "#dfe2f1", "#979db4"),
  bespin: p("#28211c", "#8a8986", "#54be0d", "#666666", "#36312e", "#5c5b5a"),
  tomorrow: p("#ffffff", "#4d4d4c", "#4271ae", "#8e908c", "#f5f5f5", "#d6d6d6"),
  tomorrow_night: p("#1d1f21", "#c5c8c6", "#b5bd68", "#969896", "#282a2e", "#373b41"),
  twilight: p("#1e1e1e", "#c7c7c7", "#7587a6", "#5f5a60", "#323232", "#464646"),
  railscasts: p("#2b2b2b", "#f4f1ed", "#da4939", "#6d9cbe", "#272935", "#5a647e"),
  paraiso_dark: p("#2f1e2e", "#a39e9b", "#06b6ef", "#8d8687", "#41323f", "#776e71"),
  paraiso_light: p("#e7e9db", "#2f1e2e", "#815ba4", "#8d8687", "#d5d3ce", "#a39e9b"),
  mocha: p("#3b3228", "#d0c8c6", "#8ab3b5", "#7e705a", "#4a3f35", "#645240"),
  val_x_light: p("#ffffff", "#1a1a1a", "#0066cc", "#555", "#f0f0f0", "#ddd"),
  val_x_dark: p("#1a1a1a", "#e5e5e5", "#58a6ff", "#8b949e", "#2d2d2d", "#404040"),
  paper: p("#f3f2ee", "#2c2c2c", "#016dbf", "#6b6b6b", "#e8e6e1", "#c4c2bd", "serif"),
  rust: p("#2d2d2d", "#e6e6e6", "#b58900", "#839496", "#1e1e1e", "#586e75"),
  vulcan: p("#2d2d2d", "#e6e6e6", "#268bd2", "#586e75", "#1e1e1e", "#657b83"),
  windows_light: p("#ffffff", "#000000", "#0078d4", "#605e5c", "#f3f3f3", "#edebe9"),
  windows_dark: p("#1e1e1e", "#ffffff", "#4fc3f7", "#cccccc", "#2d2d2d", "#3f3f3f"),
  windows_high_contrast: p("#000000", "#ffff00", "#00ff00", "#ffff00", "#1a1a1a", "#ffff00"),
  light_generic: p("#f5f5f5", "#333", "#0066cc", "#666", "#eeeeee", "#ddd"),
  dark_generic: p("#1e1e1e", "#d4d4d4", "#569cd6", "#808080", "#252526", "#3c3c3c"),
  forest: p("#1a2f1a", "#c8e6c9", "#81c784", "#4a5d4a", "#263326", "#2e4a2e"),
  midnight: p("#0d1117", "#c9d1d9", "#58a6ff", "#484f58", "#161b22", "#30363d"),
  sakura: p("#fff5f7", "#4a3728", "#d81b60", "#8d6e63", "#fce4ec", "#f8bbd0"),
  ocean: p("#0a1628", "#b3e5fc", "#0288d1", "#455a64", "#0d2137", "#37474f"),
  sand: p("#f5f0e6", "#5d4e37", "#8d6e63", "#a1887f", "#e8e0d5", "#d7ccc8"),
  rose: p("#fff0f5", "#4a2c2a", "#c2185b", "#8e6b6b", "#fce4ec", "#f8bbd0"),
  slate: p("#37474f", "#eceff1", "#78909c", "#90a4ae", "#455a64", "#546e7a"),
  amber: p("#fff8e1", "#5d4e37", "#ff8f00", "#a1887f", "#ffecb3", "#ffcc80"),
  mint: p("#e8f5e9", "#1b5e20", "#4caf50", "#66bb6a", "#c8e6c9", "#a5d6a7"),
  lavender_light: p("#f3e5f5", "#4a148c", "#7b1fa2", "#9575cd", "#e1bee7", "#ce93d8"),
  cyberpunk: p("#0d0221", "#00ff9f", "#ff2a6d", "#05d9e8", "#1a0b2e", "#7b2cbf"),
  warm: p("#fff5eb", "#3e2723", "#e65100", "#8d6e63", "#fbe9e7", "#ffccbc"),
  cool: p("#e3f2fd", "#0d47a1", "#1976d2", "#64b5f6", "#bbdefb", "#90caf9"),
  noir: p("#0a0a0a", "#e0e0e0", "#b0b0b0", "#606060", "#1a1a1a", "#333"),
  cream: p("#fffef5", "#3e3e3e", "#6b5344", "#8c7355", "#f5f4e8", "#d4c4a8", "serif"),
};

/** Map theme id -> palette key. Unmapped ids get light_generic or dark_generic by _light/_dark suffix. */
function getPaletteKey(id) {
  if (basePalettes[id]) return id;
  if (id.endsWith("_light")) return "light_generic";
  if (id.endsWith("_dark")) return "dark_generic";
  const darkish = ["matrix", "phantom", "shadow", "stealth", "incognito", "oblivion", "midnight", "noir", "drowning", "80s_after_dark"];
  return darkish.includes(id) || /dark|night|black|ink/.test(id) ? "dark_generic" : "light_generic";
}

export function getPalette(id) {
  const key = getPaletteKey(id);
  return basePalettes[key] || basePalettes.default;
}

export function cssForPalette(palette) {
  return `/* Preset theme: document colors and fonts */
body {
  font-family: ${palette.fontFamily};
  background-color: ${palette.background};
  color: ${palette.text};
  line-height: 1.5;
}
h1, h2, h3, h4, h5, h6 { color: ${palette.text}; }
a { color: ${palette.main}; }
blockquote {
  border-left: 4px solid ${palette.main};
  margin-left: 0;
  padding-left: 1rem;
  color: ${palette.sub};
}
pre, code {
  font-family: ui-monospace, "Cascadia Code", "Source Code Pro", Menlo, monospace;
}
pre {
  background: ${palette.preBg};
  color: ${palette.text};
  padding: 0.75rem 1rem;
  border-radius: 4px;
  border: 1px solid ${palette.border};
}
th, td { border: 1px solid ${palette.border}; }
th { background: ${palette.preBg}; color: ${palette.text}; }
`;
}
