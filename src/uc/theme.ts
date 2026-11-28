// Theme presets ported from the unicric client. Colours live in ./vendor/theme.css,
// keyed by the `data-theme` attribute on <html>.
export const DEFAULT_THEME_PRESET = "green-black-white";

const THEME_IDS = [
  "classic-red",
  "royal-gold",
  "emerald-night",
  "slate-orange",
  "graphite-cyan",
  "burgundy-champagne",
  "navy-coral",
  "forest-sand",
  "charcoal-amber",
  "steel-blue",
  "cobalt-sunburst",
  "turquoise-punch",
  "raspberry-orange",
  "mint-flame",
  "indigo-pop",
  "green-black-white",
  "jade-black-white",
  "primary-black-white",
  "diamond",
  "terracotta-mocha",
  "teal-black-white",
  "mint-black-white",
  "emerald-black-white",
  "crimson-gold-black",
  "violet-exchange",
];

export function resolveThemePreset(value?: string | null): string {
  const normalized = String(value || "").trim().toLowerCase();
  return THEME_IDS.includes(normalized) ? normalized : DEFAULT_THEME_PRESET;
}

export function applyThemePreset(value?: string | null): string {
  const theme = resolveThemePreset(value);
  document.documentElement.dataset.theme = theme;
  return theme;
}

// ---- Theme page preview -----------------------------------------------------------
/** ?preview-theme=<id> is set by the Theme page's preview iframe. */
export const PREVIEW_THEME_PARAM = "preview-theme";

/** Theme to boot the new UI with: the preview param if present, else the site default. */
export function getBootThemePreset(siteDefault?: string | null): string {
  const preview = new URLSearchParams(window.location.search).get(PREVIEW_THEME_PARAM);
  return resolveThemePreset(preview || siteDefault);
}
