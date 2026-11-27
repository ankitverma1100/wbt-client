import { Link, useLocation } from "react-router-dom";
import { AURA_CRASH_GAME, auraGameHref, resolveAuraGame } from "../../Pages/AuraCasino/auraCasinoData";

const crashHref = auraGameHref(AURA_CRASH_GAME);
const matkaGame = resolveAuraGame("920371");
const matkaHref = matkaGame ? auraGameHref(matkaGame) : "/main/aura-casino";

interface StripItem {
  label: string;
  to: string;
  icon?: string;
  isActive: (path: string) => boolean;
}

const ITEMS: StripItem[] = [
  { label: "Crash", to: crashHref, icon: "fa-plane", isActive: (p) => p === crashHref },
  {
    label: "Sports",
    to: "/main/dashboard",
    isActive: (p) => /^\/main\/(dashboard|matches|match-deatils)\b/.test(p),
  },
  { label: "Matka", to: matkaHref, isActive: (p) => p === matkaHref },
  {
    label: "Indian Casino",
    to: "/main/aura-casino",
    isActive: (p) => p.startsWith("/main/aura-casino") && p !== crashHref && p !== matkaHref,
  },
  {
    label: "Our Casino",
    to: "/main/casino",
    isActive: (p) => p === "/main/casino" || p.startsWith("/main/casino/"),
  },
];

/** Mobile section strip under the header, copied from unicric7 (CRASH | SPORTS | MATKA | ...). */
const MenuStrip = () => {
  const { pathname } = useLocation();

  return (
    <nav className="menu-strip d-xl-none" aria-label="Sections">
      <ul>
        {ITEMS.map((item) => {
          const active = item.isActive(pathname);
          return (
            <li key={item.label}>
              <Link
                to={item.to}
                className={`menu-strip-link ${active ? "active" : ""}`.trim()}
                aria-current={active ? "page" : undefined}>
                {item.icon ? <i className={`fas ${item.icon} menu-strip-icon`} aria-hidden="true" /> : null}
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default MenuStrip;
