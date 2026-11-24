import { Link } from "react-router-dom";
import { LiveCasinoList, VirtualCasinoList } from "../../Common/uc/CasinoGrid";

const CasinoHome = () => (
  <div className="center-container">
    <Link to="/main/aura-casino" className="game-header aura-casino-entry">
      <span>Aura Casino</span>
      <span className="aura-casino-entry-cta">
        Play 200+ games <i className="fas fa-chevron-right" />
      </span>
    </Link>

    <div className="game-header">
      <span>Live Casino</span>
    </div>
    <LiveCasinoList />

    <div className="game-header mt-2">
      <span>Virtual Casino</span>
    </div>
    <VirtualCasinoList />
  </div>
);

export default CasinoHome;
