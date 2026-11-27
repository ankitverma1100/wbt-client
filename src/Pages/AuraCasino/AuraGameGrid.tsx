import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AURA_TABS, auraGameHref, getAuraGamesByTab, type AuraTab } from "./auraCasinoData";
import "./auraCasino.css";

const FALLBACK_THUMB = "/img/demopic.jpg";

/**
 * Aura tab filter + game tiles. Used by the Aura lobby and the home page.
 * The points agreement is shown by the game page (AuraCasinoGame) when a tile is opened.
 */
const AuraGameGrid = () => {
  const nav = useNavigate();
  const [tab, setTab] = useState<AuraTab>("All Games");
  const games = getAuraGamesByTab(tab);

  return (
    <div className="aura-game-grid">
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
            role="link"
            tabIndex={0}
            onClick={() => nav(auraGameHref(game))}
            onKeyDown={(event) => {
              if (event.key === "Enter") nav(auraGameHref(game));
            }}>
            <div
              className="casino-list-item-banner"
              style={{ backgroundImage: `url("${game.thumb}"), url("${FALLBACK_THUMB}")` }}
            />
            <div className="casino-list-name">{game.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AuraGameGrid;
