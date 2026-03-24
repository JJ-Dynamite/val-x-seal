/**
 * Theme settings inspired by granular UI theme panels.
 * Supports preset/custom, hex colors, custom background (watermark/letterhead), and behavior toggles.
 */

/** Hex color string e.g. #323437 */
export type HexColor = string;

/** Semantic theme colors (hex) */
export interface ThemeColors {
  background: HexColor;
  main: HexColor;
  caret: HexColor;
  error: HexColor;
  text: HexColor;
  sub: HexColor;
  subAlt: HexColor;
  extraError: HexColor;
}

/** How a background/watermark/letterhead image is sized */
export type BackgroundSize = "cover" | "contain" | "max";

/** Custom background (watermark or full-page letterhead background) */
export interface CustomBackground {
  enabled: boolean;
  /** Local file path */
  imagePath?: string;
  /** URL (e.g. https://...) */
  imageUrl?: string;
  size: BackgroundSize;
}

/** Randomize theme mode */
export type RandomizeThemeMode = "off" | "on" | "favorite" | "light" | "dark" | "auto" | "custom";

/** Watermark: image or text overlay */
export interface WatermarkConfig {
  enabled: boolean;
  type: "image" | "text";
  /** For type image: path or url */
  imagePath?: string;
  imageUrl?: string;
  /** For type text */
  text?: string;
  /** CSS-like position: center, top, bottom, top-left, etc. */
  position?: "center" | "top" | "bottom" | "top-left" | "top-right" | "bottom-left" | "bottom-right";
  opacity?: number;
  /** Font size for text watermark (pt) */
  fontSize?: number;
}

/** Letterhead: header/footer branding */
export interface LetterheadConfig {
  enabled: boolean;
  /** Header: local path or URL */
  headerImagePath?: string;
  headerImageUrl?: string;
  /** Footer: local path or URL */
  footerImagePath?: string;
  footerImageUrl?: string;
  /** Or raw HTML for header/footer (overrides image if set) */
  headerHtml?: string;
  footerHtml?: string;
  /** Background size for header/footer images */
  headerSize?: BackgroundSize;
  footerSize?: BackgroundSize;
}

/** DocuSeal-like signature field placeholder */
export interface SignatureField {
  id: string;
  type: "signature" | "initial" | "date" | "text";
  page?: number;
  /** Percent or px; for PDF we use approximate positioning */
  x: number;
  y: number;
  width: number;
  height: number;
  label?: string;
}

export interface SignatureConfig {
  enabled: boolean;
  /** Insert placeholder blocks in document for later signing */
  placeholders: boolean;
  fields?: SignatureField[];
}

export const DEFAULT_THEME_COLORS: ThemeColors = {
  background: "#323437",
  main: "#e2b714",
  caret: "#e2b714",
  error: "#ca4754",
  text: "#d1d0c5",
  sub: "#646669",
  subAlt: "#2c2e31",
  extraError: "#7e2a33",
};

export const DEFAULT_THEME_COLORS_LIGHT: ThemeColors = {
  background: "#ffffff",
  main: "#007acc",
  caret: "#007acc",
  error: "#ca4754",
  text: "#1a1a1a",
  sub: "#646669",
  subAlt: "#e5e5e5",
  extraError: "#7e2a33",
};
