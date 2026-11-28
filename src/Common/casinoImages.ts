/**
 * Live casino pictures come from /casino/casino-list (`casinoImage`, by
 * tableId). Our own /img pictures stay as the fallback when the API gives
 * none or the picture fails to load. Names stay ours (the API's have typos).
 */
interface CasinoListItem {
  tableId?: unknown;
  casinoImage?: string | null;
}

export const getCasinoImageMap = (items?: CasinoListItem[] | null) => {
  const map = new Map<string, string>();
  items?.forEach((item) => {
    const url = String(item?.casinoImage || "").trim();
    if (item?.tableId != null && /^https?:\/\//.test(url)) map.set(String(item.tableId), url);
  });
  return map;
};
