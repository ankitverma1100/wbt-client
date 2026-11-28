import { Link } from "react-router-dom";
import MatchTable from "../../Common/uc/MatchTable";
import { useActiveMatches } from "../../Common/uc/useActiveMatches";
import { LiveCasinoList } from "../../Common/uc/CasinoGrid";
import AuraGameGrid from "../AuraCasino/AuraGameGrid";
import { setUiMode } from "../../uiMode";

// Most-used first. Rendered with the unicric sports-tab markup (icons show below xl).
const QUICK_LINKS = [
  { to: "/main/matches", icon: "fa-play-circle", label: "In-Play" },
  { to: "/main/casino", icon: "fa-dice", label: "Casino" },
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
      <ul className="nav nav-pills sports-tab">
        {QUICK_LINKS.map((item) => (
          <li key={item.to} className="nav-item">
            <Link to={item.to} className="nav-link">
              <div className="d-xl-none">
                <i className={`fas ${item.icon}`} />
              </div>
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
        {/* Same action as "Change Theme" in the account menu: switch to the classic UI */}
        <li className="nav-item">
          <button type="button" className="nav-link" onClick={() => setUiMode("classic")}>
            <div className="d-xl-none">
              <i className="fas fa-palette" />
            </div>
            <span>Theme</span>
          </button>
        </li>
      </ul>

      {/* unicric7 wraps the list in tab-content mt-1 (4px gap under the tab strip) */}
      <div className="tab-content mt-1">
        <div className="tab-pane active">
          <MatchTable matches={activeMatches} loading={isLoading} />
        </div>
      </div>

      {/* Section titles use unicric7's home-indian-casino-section markup (black bar) */}
      <section className="home-indian-casino-section mt-2">
        <div className="home-indian-casino-section__heading">
          <Link to="/main/casino">Live Casino</Link>
        </div>
        <LiveCasinoList />
      </section>

      <section className="home-indian-casino-section mt-2">
        <div className="home-indian-casino-section__heading">
          <Link to="/main/aura-casino">Aura Casino</Link>
        </div>
        <AuraGameGrid />
      </section>
    </div>
  );
};

export default Dashboard;
