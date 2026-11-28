import { useNavigate } from "react-router-dom";
import { useCasinoListQuery } from "../../store/service/userServices/userServices";
import { getCasinoImageMap } from "../casinoImages";

export const LIVE_CASINOS = [
  { id: "54", img: "/img/54.jpeg", name: "Andar Bahar" },
  { id: "51", img: "/img/51.jpeg", name: "Teen Patti" },
  { id: "53", img: "/img/53.jpeg", name: "Lucky7" },
  { id: "52", img: "/img/62.jpeg", name: "Dragon Tiger" },
  { id: "56", img: "/img/56.jpeg", name: "Amar Akbar Anthony" },
  { id: "61", img: "/img/61.jpeg", name: "1 Day Teen Patti" },
  { id: "62", img: "/img/52.jpeg", name: "Dragon Tiger Line" },
];

export const VIRTUAL_CASINOS = [
  { id: "v99", img: "/img/99.jpeg", name: "Virtual Casino" },
  { id: "v110", img: "/img/110.jpeg", name: "Virtual Casino" },
  { id: "v54", img: "/img/54-v.jpeg", name: "Andar Bahar (Virtual)" },
];

interface CardProps {
  img: string;
  /** Our own picture, shown underneath in case `img` (from the API) fails to load */
  fallback?: string;
  name: string;
  disabled?: boolean;
  onClick?: () => void;
}

const CasinoCard = ({ img, fallback, name, disabled, onClick }: CardProps) => (
  <div
    className={`casino-list-item ${disabled ? "casino-list-item-disabled" : ""}`.trim()}
    onClick={disabled ? undefined : onClick}>
    <div
      className="casino-list-item-banner"
      style={{
        // Layered: a broken API picture leaves the fallback visible
        backgroundImage:
          fallback && fallback !== img ? `url("${img}"), url("${fallback}")` : `url("${img}")`,
      }}
    />
    <div className="casino-list-name">{name}</div>
  </div>
);

/** Live casino tables. Only tables enabled for the user are clickable. */
export const LiveCasinoList = () => {
  const nav = useNavigate();
  const { data } = useCasinoListQuery();
  const activeTableIds = data?.data?.map((item: any) => item.tableId) || [];
  const apiImages = getCasinoImageMap(data?.data);

  return (
    <div className="casino-list">
      {LIVE_CASINOS.map((casino) => (
        <CasinoCard
          key={casino.id}
          img={apiImages.get(casino.id) || casino.img}
          fallback={casino.img}
          name={casino.name}
          disabled={!activeTableIds.includes(casino.id)}
          onClick={() => nav(`/main/casino/${casino.id}`)}
        />
      ))}
    </div>
  );
};

/** Virtual casino banners (display only, as before). */
export const VirtualCasinoList = () => (
  <div className="casino-list">
    {VIRTUAL_CASINOS.map((casino) => (
      <CasinoCard key={casino.id} img={casino.img} name={casino.name} />
    ))}
  </div>
);
