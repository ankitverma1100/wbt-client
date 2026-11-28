/**
 * Panel the header ticker message belongs to: the site's registrable domain
 * (e.g. "antpro.co"). /message/get-message returns 400 without it. Localhost
 * falls back to antpro.co so the dev server shows the live message.
 */
export const getPanelName = () => {
  const host = window.location.hostname;
  if (!host || host === "localhost" || /^[\d.]+$/.test(host)) return "antpro.co";
  return host.split(".").slice(-2).join(".");
};
