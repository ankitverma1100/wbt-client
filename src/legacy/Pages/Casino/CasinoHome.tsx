import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./style.scss";
import { useCasinoListQuery } from "../../../store/service/userServices/userServices";
import { getCasinoImageMap } from "../../../Common/casinoImages";
import {
  AURA_TABS,
  auraGameHref,
  getAuraGamesByTab,
  type AuraTab,
} from "../../../Pages/AuraCasino/auraCasinoData";

const AURA_FALLBACK_THUMB = "/img/demopic.jpg";

const LIVE_CASINOS = [
  { id: "54", img: "/img/54.jpeg", name: "Andar Bahar" },
  { id: "51", img: "/img/51.jpeg", name: "Teen Patti" },
  { id: "53", img: "/img/53.jpeg", name: "Lucky7" },
  { id: "52", img: "/img/62.jpeg", name: "Dragon Tiger" },
  { id: "56", img: "/img/56.jpeg", name: "Amar Akbar Anthony" },
  // { id: "100", img: "/img/worli-matka-tvs.jpeg", name: "Worli Matka" },
  { id: "61", img: "/img/61.jpeg", name: "1 Day Teen Patti" },
  { id: "62", img: "/img/52.jpeg", name: "Dragon Tiger Line" },
];

interface TileProps {
  img: string;
  name: string;
  shape: "square" | "portrait";
  disabled?: boolean;
  fallback?: string;
  onOpen: () => void;
}

/** One game card: image with the name in a bar underneath. */
const CasinoTile = ({ img, name, shape, disabled = false, fallback, onOpen }: TileProps) => (
  <div
    className={`casino-tile casino-tile--${shape}${disabled ? " is-disabled" : ""}`}
    role="link"
    tabIndex={disabled ? -1 : 0}
    aria-disabled={disabled}
    onClick={() => !disabled && onOpen()}
    onKeyDown={(event) => {
      if (!disabled && event.key === "Enter") onOpen();
    }}>
    <img
      src={img || fallback}
      alt={name}
      loading="lazy"
      onError={(event) => {
        const el = event.currentTarget;
        if (fallback && !el.src.endsWith(fallback)) el.src = fallback;
      }}
    />
    <div className="casino-tile-name">{name}</div>
  </div>
);

/** Aura (international) casino: tab filter + game grid. */
const AuraCasinoSection = () => {
  const nav = useNavigate();
  const [tab, setTab] = useState<AuraTab>("All Games");
  const games = getAuraGamesByTab(tab);

  return (
    <section className="casino-section">
      <div className="new-heading casino-section-title">Aura Casino</div>
      <div className="casino-filter" role="tablist">
        {AURA_TABS.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={tab === item}
            className={`casino-filter-chip${tab === item ? " active" : ""}`}
            onClick={() => setTab(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className="casino-grid">
        {games.map((game) => (
          <CasinoTile
            key={`${game.launchId}-${game.name}`}
            img={game.thumb}
            name={game.name}
            shape="portrait"
            fallback={AURA_FALLBACK_THUMB}
            onOpen={() => nav(auraGameHref(game))}
          />
        ))}
      </div>
    </section>
  );
};

const CasinoHome = () => {
  const nav = useNavigate();
  const { data } = useCasinoListQuery();

  // Tables the API reports as open
  const activeTableIds = data?.data?.map((item) => item.tableId) || [];
  const apiImages = getCasinoImageMap(data?.data);

  return (
    <div className="container-fluid p-2 casino-home">
      <section className="casino-section">
        <div className="new-heading casino-section-title">Live Casino</div>
        <div className="casino-grid">
          {LIVE_CASINOS.map((casino) => (
            <CasinoTile
              key={casino.id}
              img={apiImages.get(casino.id) || casino.img}
              fallback={casino.img}
              name={casino.name}
              shape="square"
              disabled={!activeTableIds.includes(casino.id)}
              onOpen={() => nav(`/main/casino/${casino.id}`)}
            />
          ))}
        </div>
      </section>

      <AuraCasinoSection />
    </div>
  );
};

export default CasinoHome;
