import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuraNoticeGate from "./AuraNotice";
import { AURA_TABS, auraGameHref, getAuraGamesByTab, type AuraTab } from "./auraCasinoData";
import "./auraCasino.css";

const FALLBACK_THUMB = "/img/demopic.jpg";

const AuraCasinoLobby = () => {
  const nav = useNavigate();
  const [tab, setTab] = useState<AuraTab>("All Games");
  const games = getAuraGamesByTab(tab);

  return (
    <AuraNoticeGate>
      <div className="center-container aura-casino-lobby">
        <div className="game-header">
          <span>Aura Casino</span>
        </div>

        <div className="aura-tabs" role="tablist">
          {AURA_TABS.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={tab === item}
              className={`aura-tab ${tab === item ? "active" : ""}`.trim()}
              onClick={() => setTab(item)}>
              {item}
            </button>
          ))}
        </div>

        <div className="casino-list mt-2">
          {games.map((game) => (
            <div
              key={`${game.launchId}-${game.name}`}
              className="casino-list-item"
              onClick={() => nav(auraGameHref(game))}>
              <div
                className="casino-list-item-banner"
                style={{ backgroundImage: `url("${game.thumb}"), url("${FALLBACK_THUMB}")` }}
              />
              <div className="casino-list-name">{game.name}</div>
            </div>
          ))}
        </div>
      </div>
    </AuraNoticeGate>
  );
};

export default AuraCasinoLobby;
