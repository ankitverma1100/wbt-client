import { Link } from "react-router-dom";
import MatchTable from "../../Common/uc/MatchTable";
import { useActiveMatches } from "../../Common/uc/useActiveMatches";
import { LiveCasinoList } from "../../Common/uc/CasinoGrid";

// Most-used first. Icons are Font Awesome so they pick up the theme colour.
const QUICK_LINKS = [
  { to: "/main/matches", icon: "fa-play-circle", label: "In-Play" },
  { to: "/main/casino", icon: "fa-dice", label: "Casino" },
  { to: "/main/aura-casino", icon: "fa-dharmachakra", label: "Aura Casino" },
  { to: "/main/freegames", icon: "fa-gamepad", label: "Free Games" },
  { to: "/main/ledger", icon: "fa-book", label: "Ledger" },
  { to: "/main/statement", icon: "fa-file-invoice", label: "Statement" },
  { to: "/main/profile", icon: "fa-user", label: "Profile" },
  { to: "/main/changepassword", icon: "fa-key", label: "Password" },
  { to: "/main/rules", icon: "fa-info-circle", label: "Rules" },
];

const Dashboard = () => {
  const { activeMatches, isLoading } = useActiveMatches();

  return (
    <div className="center-container home-dashboard">
      <div className="quick-links">
        {QUICK_LINKS.map((item) => (
          <Link key={item.to} to={item.to} className="quick-link">
            <span className="quick-link-icon" aria-hidden="true">
              <i className={`fas ${item.icon}`} />
            </span>
            <span className="quick-link-label">{item.label}</span>
          </Link>
        ))}
      </div>

      <div className="game-header mt-1">
        <span>In Play</span>
      </div>
      <MatchTable matches={activeMatches} loading={isLoading} />

      <div className="game-header mt-2">
        <span>Live Casino</span>
      </div>
      <LiveCasinoList />
    </div>
  );
};

export default Dashboard;
