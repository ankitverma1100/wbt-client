import { useNavigate } from "react-router-dom";
import "./style.scss";
import { useCasinoListQuery } from "../../store/service/userServices/userServices";
import { indianCasinoGames } from "../AuraCasino/indianCasinoGames";
import { lotteryGames } from "../AuraCasino/lotteryGames";

const CasinoHome = () => {
  const nav = useNavigate();
  const { data } = useCasinoListQuery();

  const activeTableIds = data?.data?.map((item) => String(item.tableId)) || [];
  const activeTableIdSet = new Set(activeTableIds);
  const additionalGameIds = new Set(["58", "70", "59"]);

  const liveCasino = [
    { id: "52", img: "/img/casino/dragon-tiger.webp", name: "DRAGON TIGER" },
    { id: "62", img: "/img/casino/dragon-tiger.webp", name: "DRAGON TIGER 2" },
    { id: "53", img: "/img/casino/lucky-b.webp", name: "LUCKY7B" },
    { id: "56", img: "/img/casino/a-a-a.webp", name: "AMAR AKBAR ANTHONY" },
    { id: "51", img: "/img/casino/teen-patti-2020.webp", name: "TEEN PATTI 2020" },
    { id: "54", img: "/img/casino/andar-bahar-2.webp", name: "ANDAR BAHAR 2" },
    { id: "61", img: "/img/casino/teen-patti-odi.webp", name: "TEEN PATTI ODI" },
    { id: "100", img: "/img/casino/worli-matka.webp", name: "WORLI MATKA" },
    { id: "55", img: "/img/casino/lucky-a.webp", name: "LUCKY7A" },
    { id: "3", img: "/img/casino/3-card-jugdment.webp", name: "3 CARD JUDGEMENT" },
    { id: "58", img: "/assets/casino/indian/card32.jpg", name: "32 CARDS A" },
    { id: "70", img: "/assets/casino/indian/baccarat-new.avif", name: "BACCARAT 2" },
    { id: "59", img: "/assets/casino/indian/poker2020-new.avif", name: "POKER 20-20" },
  ];

  return (
    <div className="casino-page">
      {/* ===== LIVE CASINO ===== */}
      <div className="casino-section-title ">LIVE CASINO</div>

      <div className="casino-grid">
        {liveCasino
          .filter((item) => activeTableIdSet.has(item.id) || additionalGameIds.has(item.id))
          .map((item) => (
            <div key={item.id} className="casino-grid-item">
              <div
                className="casino-card active"
                onClick={() => nav(`/main/casino/${item.id}`)}
              >
                <img src={item.img} alt={item.name} />
                <div className="casino-card-title">{item.name}</div>
              </div>
            </div>
          ))}
      </div>

      <div className="casino-section-title">AURA CASINO</div>
      <div className="casino-grid">
        {indianCasinoGames.map((game) => (
          <div className="casino-grid-item" key={game.id}>
            <div className="casino-card active" onClick={() => nav(`/main/aura-casino/indian/${game.id}`)}>
              <img src={game.image} alt={game.name} loading="lazy" />
              <div className="casino-card-title">{game.name}</div>
            </div>
          </div>
        ))}
        {lotteryGames.map((game) => (
          <div className="casino-grid-item" key={game.id}>
            <div className="casino-card active" onClick={() => nav(`/main/aura-casino/lottery/${game.id}`)}>
              <img src={game.image} alt={game.name} loading="lazy" />
              <div className="casino-card-title">{game.name}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CasinoHome;
