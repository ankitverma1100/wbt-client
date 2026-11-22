/**
 * Which interface to boot: "new" (unicric-style re-skin) or "classic" (the
 * original ant-client UI in src/legacy). Stored in a cookie rather than
 * localStorage because logout / 401 handling calls localStorage.clear().
 * Can also be forced with ?ui=new or ?ui=classic in the URL.
 */
export type UiMode = "new" | "classic";

const KEY = "ui-mode";

const save = (mode: UiMode) => {
  document.cookie = `${KEY}=${mode}; path=/; max-age=31536000; SameSite=Lax`;
};

export const getUiMode = (): UiMode => {
  const fromUrl = new URLSearchParams(window.location.search).get("ui");
  if (fromUrl === "new" || fromUrl === "classic") {
    save(fromUrl);
    return fromUrl;
  }
  const match = document.cookie.match(/(?:^|;\s*)ui-mode=(\w+)/);
  return match?.[1] === "classic" ? "classic" : "new";
};

/** Switch interface. A full reload is needed so only that UI's global CSS loads. */
export const setUiMode = (mode: UiMode) => {
  save(mode);
  const url = new URL(window.location.href);
  url.searchParams.delete("ui");
  window.location.replace(url.toString());
};
