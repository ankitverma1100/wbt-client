export interface NavItem {
  label: string;
  to: string;
  icon: string;
}

/** Top navigation (desktop) and sidebar menu – the ant-client feature set. */
export const NAV_ITEMS: NavItem[] = [
  { label: "Home", to: "/main/dashboard", icon: "fa-home" },
  { label: "In-Play", to: "/main/matches", icon: "fa-play-circle" },
  { label: "Casino", to: "/main/casino", icon: "fa-dice" },
  { label: "Aura Casino", to: "/main/aura-casino", icon: "fa-dharmachakra" },
  { label: "Free Games", to: "/main/freegames", icon: "fa-gamepad" },
  { label: "My Ledger", to: "/main/ledger", icon: "fa-book" },
  { label: "Statement", to: "/main/statement", icon: "fa-file-invoice" },
  { label: "Profile", to: "/main/profile", icon: "fa-user" },
  { label: "Rules", to: "/main/rules", icon: "fa-info-circle" },
];

/** Account dropdown under the username. */
export const ACCOUNT_ITEMS: { label: string; to: string }[] = [
  { label: "Profile", to: "/main/profile" },
  { label: "Account Statement", to: "/main/statement" },
  { label: "My Ledger", to: "/main/ledger" },
  { label: "Pending Bets", to: "/main/pending" },
  { label: "Change Password", to: "/main/changepassword" },
  { label: "Rules", to: "/main/rules" },
];

export const getLogoSrc = (isAntPro: boolean) => {
  if (isAntPro) return "/img/logo.png";
  return window.location.hostname.includes("mumbaiexchange9")
    ? "/img/mum-img.png"
    : "/img/logo12.png";
};
