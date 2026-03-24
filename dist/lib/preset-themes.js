/**
 * All 187 preset theme names (settings-compatible) plus "custom" for custom theme solution.
 * Presets match common naming; use themeMode "custom" and themeColors for full control.
 */
export const PRESET_THEME_IDS = [
    "9009", "aether", "aurora", "beach", "bingsu", "blueberry_dark", "blueberry_light",
    "camping", "catppuccin", "chaos_theory", "cheesecake", "dark_note", "desert_oasis",
    "dino", "dmg", "dots", "dracula", "dualshot", "ez_mode", "fire", "froyo", "fruit_chew",
    "fundamentals", "future_funk", "graen", "grape", "horizon", "husqy", "iceberg_light",
    "iceberg_dark", "incognito", "ishtar", "lavender", "lil_dragon", "matrix", "menthol",
    "metropolis", "milkshake", "modern_ink", "moonlight", "mr_sleeves", "night_runner",
    "nord_light", "nord_dark", "oblivion", "our_theme", "passion_fruit", "pastel",
    "phantom", "rainbow_trail", "red_samurai", "retrocast", "rgb", "sewing_tin",
    "sewing_tin_light", "shadow", "snes", "solarized_osaka", "solarized_light",
    "solarized_dark", "stealth", "strawberry", "suisei", "sunset", "tangerine", "taro",
    "terrazzo", "tiramisu", "trackday", "trance", "tron_orange", "evil_eye", "discord",
    "material", "80s_after_dark", "monokai", "drowning", "dark_magic_girl", "serika_dark",
    "serika_light", "one_dark", "one_light", "github_light", "github_dark", "gruvbox_dark",
    "gruvbox_light", "tokyo_night", "tokyo_day", "ayu_dark", "ayu_light", "palenight",
    "oceanic_next", "cobalt", "synthwave", "zenburn", "sublime", "vscode_dark", "vscode_light",
    "default", "serif", "sans", "mono", "dark", "sepia", "high_contrast", "academic",
    "minimal", "report", "high-contrast", "alpine", "apathy", "ashes", "atelier_cave_light",
    "atelier_cave_dark", "atelier_dune_light", "atelier_dune_dark", "atelier_estuary_light",
    "atelier_estuary_dark", "atelier_forest_light", "atelier_forest_dark", "atelier_heath_light",
    "atelier_heath_dark", "atelier_lakeside_light", "atelier_lakeside_dark", "atelier_plateau_light",
    "atelier_plateau_dark", "atelier_savanna_light", "atelier_savanna_dark", "atelier_seaside_light",
    "atelier_seaside_dark", "atelier_sulphurpool_light", "atelier_sulphurpool_dark",
    "bespin", "brewer", "bright", "chalk", "codeschool", "colors", "eighties", "embers",
    "flat", "google_dark", "google_light", "grayscale_dark", "grayscale_light", "greenscreen",
    "harmonic", "hopscotch", "marrakesh", "mocha", "nicotine", "paraiso_dark", "paraiso_light",
    "pop", "railscasts", "shapeshifter", "summerfruit_dark", "summerfruit_light", "threezerotwofour",
    "tomorrow_night", "tomorrow", "tube", "twilight", "yeti", "paper", "rust", "vulcan",
    "windows_light", "windows_dark", "windows_high_contrast", "val_x_light", "val_x_dark",
    "forest", "midnight", "sakura", "ocean", "sand", "rose", "slate", "amber", "mint",
    "lavender_light", "cyberpunk", "warm", "cool", "noir", "cream",
];
/** Number of built-in preset themes (187) */
export const PRESET_THEME_COUNT = 187;
/** Special id for custom theme (use themeColors in config) */
export const CUSTOM_THEME_ID = "custom";
/** All preset names + custom for display/selection */
export function getAllPresetAndCustomThemeIds() {
    return [...PRESET_THEME_IDS.slice(0, PRESET_THEME_COUNT), CUSTOM_THEME_ID];
}
export function isPresetThemeId(id) {
    return id === CUSTOM_THEME_ID || PRESET_THEME_IDS.includes(id);
}
//# sourceMappingURL=preset-themes.js.map