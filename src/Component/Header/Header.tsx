import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { isAntPro } from "../../Pages/CasinoDetails/Constant";
import {
  useGetMessageQuery,
  useLogOutMutation,
} from "../../store/service/userServices/userServices";
import { ACCOUNT_ITEMS, NAV_ITEMS } from "./navItems";
import ThemedLogo from "../../Common/uc/ThemedLogo";
import MenuStrip from "./MenuStrip";
import LatestEvents from "./LatestEvents";
import HeaderSearch from "./HeaderSearch";
import { getPanelName } from "../../Common/panelName";
import "./style.scss";

interface Props {
  onMenuClick: () => void;
  userBalance?: { balance?: number; liability?: number };
}

const formatAmount = (value?: number) =>
  Number.isFinite(Number(value)) ? Number(value).toFixed(2) : "0.00";

interface AccountMenuProps {
  className: string;
  linkClassName: string;
  open: boolean;
  onToggle: () => void;
  onNavigate: () => void;
  onSignOut: () => void;
  userId: string | null;
  username: string | null;
}

const AccountMenu = ({
  className,
  linkClassName,
  open,
  onToggle,
  onNavigate,
  onSignOut,
  userId,
  username,
}: AccountMenuProps) => (
  <div className={`dropdown account-menu ${className}`}>
    <a
      className={`user-name ${linkClassName} d-inline-block dropdown-toggle`}
      aria-expanded={open}
      onClick={onToggle}>
      {userId}
      {username ? <span className="d-none d-md-inline"> ({username})</span> : null}
      <i className="fas fa-chevron-down ms-1" />
    </a>
    {open ? (
      <ul className="dropdown-menu show dropdown-menu-end user-menu-dropdown">
        {ACCOUNT_ITEMS.map((item) => (
          <li key={item.to}>
            <Link className="dropdown-item" to={item.to} onClick={onNavigate}>
              {item.label}
            </Link>
          </li>
        ))}
        <li>
          <Link className="dropdown-item" to="/main/theme" onClick={onNavigate}>
            Change Theme
          </Link>
        </li>
        <li>
          <hr className="dropdown-divider" />
        </li>
        <li>
          <button type="button" className="dropdown-item" onClick={onSignOut}>
            Sign Out
          </button>
        </li>
      </ul>
    ) : null}
  </div>
);

const Header = ({ onMenuClick, userBalance }: Props) => {
  const nav = useNavigate();
  const { pathname } = useLocation();
  // unicric7 match pages: 🏠 instead of ☰ and no event / section strips
  const isMatchPage = pathname.startsWith("/main/match-deatils/");
  const [logOut] = useLogOutMutation();
  const { data: messageData } = useGetMessageQuery({ panelName: getPanelName() }, {});
  const [menuOpen, setMenuOpen] = useState(false);

  const userId = localStorage.getItem("userId");
  const username = localStorage.getItem("username");
  const headerMessage =
    typeof messageData?.data === "string" ? messageData.data.trim() : "";

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleOutside = (event: MouseEvent | TouchEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest?.(".account-menu")) setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
    };
  }, [menuOpen]);

  const handleLogOut = async () => {
    setMenuOpen(false);
    const res: any = await logOut().unwrap();
    if (res) {
      localStorage.clear();
      nav("/login");
    }
  };

  const ticker = (
    <div className="news-marquee" aria-label="Header message ticker">
      <div className="news-marquee-track">
        <span>{headerMessage}</span>
      </div>
    </div>
  );

  const menuProps = {
    open: menuOpen,
    onToggle: () => setMenuOpen((prev) => !prev),
    onNavigate: () => setMenuOpen(false),
    onSignOut: handleLogOut,
    userId,
    username,
  };

  return (
    <section className="header">
      <div className="header-top">
        <div className="logo-header">
          {isMatchPage ? (
            <Link
              className="d-xl-none match-detail-mobile-home-link"
              to="/main/dashboard"
              aria-label="Home">
              <i className="fas fa-home me-1" />
            </Link>
          ) : (
            <a
              className="d-xl-none"
              href="#"
              aria-label="Open menu"
              onClick={(event) => {
                event.preventDefault();
                onMenuClick();
              }}>
              <i className="fas fa-bars me-2" />
            </a>
          )}
          <Link to="/main/dashboard">
            <ThemedLogo isAntPro={isAntPro} />
          </Link>
        </div>

        <div className="user-details">
          <div className="search-box-container d-none d-xl-block">
            <HeaderSearch label="Toggle desktop search" />
          </div>
          <div className="header-rules ms-3">
            <Link className="rules-link pointer" to="/main/rules">
              <b>Rules</b>
            </Link>
          </div>

          <div className="user-balance ms-1 ms-xl-3">
            <div>
              <span>Balance:</span>
              <b>{formatAmount(userBalance?.balance)}</b>
            </div>
            <div>
              <span
                className="header-exposure pointer"
                onClick={() => nav("/main/pending")}>
                <span>Exp:</span>
                <b>{formatAmount(userBalance?.liability)}</b>
              </span>
              <AccountMenu
                className="d-inline-block d-xl-none"
                linkClassName="ms-1"
                {...menuProps}
              />
            </div>
          </div>

          <AccountMenu
            className="d-none d-xl-block"
            linkClassName="ms-3"
            {...menuProps}
          />
        </div>

        {headerMessage ? (
          <div className="news d-none d-xl-block">{ticker}</div>
        ) : null}
        <div className="search-box-container d-xl-none">
          <HeaderSearch label="Toggle mobile search" />
          {headerMessage ? <div className="news">{ticker}</div> : null}
        </div>
      </div>

      {isMatchPage ? null : (
        <>
          <LatestEvents />
          <MenuStrip />
        </>
      )}

      <div className="header-bottom d-none d-xl-block">
        <nav className="navbar navbar-expand">
          <ul className="navbar-nav">
            {NAV_ITEMS.map((item) => (
              <li key={item.to} className="nav-item">
                <NavLink
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`.trim()
                  }
                  to={item.to}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
};

export default Header;
