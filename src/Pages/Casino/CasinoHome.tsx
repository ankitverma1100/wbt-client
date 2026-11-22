import { LiveCasinoList, VirtualCasinoList } from "../../Common/uc/CasinoGrid";

const CasinoHome = () => (
  <div className="center-container">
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
