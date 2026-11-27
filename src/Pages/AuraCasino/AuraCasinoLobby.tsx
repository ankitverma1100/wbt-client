import AuraGameGrid from "./AuraGameGrid";

/** Aura game list; the points agreement is shown when a game is opened (AuraCasinoGame). */
const AuraCasinoLobby = () => (
  <div className="center-container aura-casino-lobby">
    <div className="game-header">
      <span>Aura Casino</span>
    </div>
    <AuraGameGrid />
  </div>
);

export default AuraCasinoLobby;
