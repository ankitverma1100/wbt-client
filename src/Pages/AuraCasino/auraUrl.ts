const TOKEN_PREFIX = "ant999-";
const FAST_GAME_IDS = new Set(["80001", "80002", "80003", "80004"]);

// The first Indian Casino poster group uses the chip UI IDs (base ID + 1).
// As in unicric-client, Aura opens the admin UI version (base ID + 2).
export function getAuraLaunchId(cardId: string): string {
  if (FAST_GAME_IDS.has(cardId)) return cardId;
  const baseId = /^\d{6}$/.test(cardId) && cardId.endsWith("1")
    ? cardId.slice(0, -1)
    : cardId;
  return `${baseId}2`;
}

export function buildAuraCasinoUrl(baseUrl: string, token: string, operatorId: string, cardId: string): string {
  return buildAuraLaunchUrl(baseUrl, token, operatorId, getAuraLaunchId(cardId));
}

export function buildAuraLaunchUrl(baseUrl: string, token: string, operatorId: string, launchId: string): string {
  if (!/^\d+$/.test(launchId)) return "";
  return buildAuraSessionUrl(baseUrl, token, operatorId, launchId);
}

export function buildAuraLobbyUrl(baseUrl: string, token: string, operatorId: string): string {
  return buildAuraSessionUrl(baseUrl, token, operatorId, "lobby");
}

function buildAuraSessionUrl(baseUrl: string, token: string, operatorId: string, destination: string): string {
  const cleanBaseUrl = baseUrl.trim().replace(/\/+$/, "");
  const cleanToken = token.trim();
  if (!cleanBaseUrl || !cleanToken || !operatorId.trim()) return "";
  const auraToken = cleanToken.startsWith(TOKEN_PREFIX) ? cleanToken : `${TOKEN_PREFIX}${cleanToken}`;
  return `${cleanBaseUrl}/${encodeURIComponent(auraToken)}/${encodeURIComponent(operatorId.trim())}/${encodeURIComponent(destination)}`;
}
