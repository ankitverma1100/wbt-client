import { useParams } from "react-router-dom";
import AuraNoticeGate from "./AuraNotice";
import { buildAuraGameUrl, getAuraLaunchId, resolveAuraGame } from "./auraCasinoData";
import "./auraCasino.css";

const AuraCasinoGame = () => {
  const { gameId = "" } = useParams();
  const id = decodeURIComponent(gameId);
  const game = resolveAuraGame(id);
  const launchId = getAuraLaunchId(game) || id;
  const token = localStorage.getItem("client-token") || "";
  const iframeSrc = buildAuraGameUrl(token, launchId);

  return (
    // Keyed by game so switching tables asks again
    <AuraNoticeGate key={id}>
      <div className="center-container aura-casino-game">
        {iframeSrc ? (
          <iframe
            key={iframeSrc}
            src={iframeSrc}
            title={game?.name || "Aura Casino"}
            className="aura-casino-iframe"
            allow="autoplay; fullscreen"
            allowFullScreen
          />
        ) : (
          <div className="aura-casino-empty">Unable to load Aura Casino. Please log in again.</div>
        )}
      </div>
    </AuraNoticeGate>
  );
};

export default AuraCasinoGame;
