/**
 * All 187 preset theme names (settings-compatible) plus "custom" for custom theme solution.
 * Presets match common naming; use themeMode "custom" and themeColors for full control.
 */
export declare const PRESET_THEME_IDS: readonly string[];
/** Number of built-in preset themes (187) */
export declare const PRESET_THEME_COUNT = 187;
/** Special id for custom theme (use themeColors in config) */
export declare const CUSTOM_THEME_ID = "custom";
/** All preset names + custom for display/selection */
export declare function getAllPresetAndCustomThemeIds(): string[];
export declare function isPresetThemeId(id: string): boolean;
//# sourceMappingURL=preset-themes.d.ts.map