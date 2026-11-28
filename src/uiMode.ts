/**
 * Which interface to boot: "new" (unicric-style re-skin) or "classic" (the
 * original ant-client UI in src/legacy). Stored in a cookie rather than
 * localStorage because logout / 401 handling calls localStorage.clear().
 * Can also be forced with ?ui=new or ?ui=classic in the URL.
 */
export type UiMode = "new" | "classic";

const KEY = "ui-mode";

/** ?preview-ui=new|classic is set by the Theme page's preview iframe; it is never saved. */
export const PREVIEW_UI_PARAM = "preview-ui";

const save = (mode: UiMode) => {
  document.cookie = `${KEY}=${mode}; path=/; max-age=31536000; SameSite=Lax`;
};

const asMode = (value: string | null | undefined): UiMode | null =>
  value === "new" || value === "classic" ? value : null;

/** True inside the Theme page's preview iframe. */
export const isThemePreview = () =>
  asMode(new URLSearchParams(window.location.search).get(PREVIEW_UI_PARAM)) !== null;

export const getUiMode = (): UiMode => {
  const params = new URLSearchParams(window.location.search);
  const preview = asMode(params.get(PREVIEW_UI_PARAM));
  if (preview) return preview;
  const fromUrl = asMode(params.get("ui"));
  if (fromUrl) {
    save(fromUrl);
    return fromUrl;
  }
  const match = document.cookie.match(/(?:^|;\s*)ui-mode=(\w+)/);
  return match?.[1] === "classic" ? "classic" : "new";
};

/**
 * Switch interface. A full reload is needed so only that UI's global CSS loads.
 * Pass `path` to land somewhere else than the current page.
 */
export const setUiMode = (mode: UiMode, path?: string) => {
  save(mode);
  const url = path
    ? new URL(path, window.location.origin)
    : new URL(window.location.href);
  url.searchParams.delete("ui");
  window.location.replace(url.toString());
};
