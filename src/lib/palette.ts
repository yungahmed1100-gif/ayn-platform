/**
 * Mirror of the colour tokens in src/styles/tokens.css, used to test contrast.
 * Keep the two in sync: the contrast test is the guard-rail.
 */
export const PALETTE = {
  "ink-950": "#171613",
  "ink-800": "#302D27",
  "ink-600": "#5C574C",
  "paper-50": "#FAF8F1",
  "paper-100": "#F2EEE3",
  "gold-500": "#D9A928",
  "gold-600": "#B98913",
  "gold-700": "#8A6508",
  "gold-200": "#F1D98B",
  "clay-500": "#B9684E",
  "clay-700": "#8E4A34",
  "sage-500": "#6E806A",
  "sage-700": "#4D5C4A",
  "sky-500": "#5F8490",
  "sky-700": "#3F5F69",
  "error-600": "#A94F46",
} as const;

export type PaletteToken = keyof typeof PALETTE;

const AA_TEXT = 4.5;


export const TEXT_PAIRS: ReadonlyArray<{ fg: PaletteToken; bg: PaletteToken; min: number; use: string }> = [
  { fg: "ink-950", bg: "paper-50", min: AA_TEXT, use: "body text" },
  { fg: "ink-800", bg: "paper-50", min: AA_TEXT, use: "headings" },
  { fg: "ink-600", bg: "paper-50", min: AA_TEXT, use: "muted text" },
  { fg: "ink-600", bg: "paper-100", min: AA_TEXT, use: "muted text on cards" },
  { fg: "gold-700", bg: "paper-50", min: AA_TEXT, use: "gold text" },
  { fg: "gold-700", bg: "paper-100", min: AA_TEXT, use: "gold text on cards" },
  { fg: "sage-700", bg: "paper-50", min: AA_TEXT, use: "success text" },
  { fg: "sky-700", bg: "paper-50", min: AA_TEXT, use: "info / link text" },
  { fg: "clay-700", bg: "paper-50", min: AA_TEXT, use: "editorial accent text" },
  { fg: "error-600", bg: "paper-50", min: AA_TEXT, use: "error text" },
  { fg: "paper-50", bg: "ink-950", min: AA_TEXT, use: "reversed body" },
  { fg: "gold-500", bg: "ink-950", min: AA_TEXT, use: "gold on ink" },
  { fg: "ink-950", bg: "gold-500", min: AA_TEXT, use: "primary button label" },
  { fg: "ink-950", bg: "gold-200", min: AA_TEXT, use: "selected state" },
];
