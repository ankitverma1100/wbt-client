import { Link, useParams } from "react-router-dom";
import { indianCasinoGames } from "./indianCasinoGames";
import { lotteryGames } from "./lotteryGames";
import { buildAuraCasinoUrl, buildAuraLaunchUrl, buildAuraLobbyUrl } from "./auraUrl";
import "./auraCasino.scss";

const baseUrl = import.meta.env.VITE_AURA_CASINO_URL?.trim() ?? "";
const operatorId = import.meta.env.VITE_AURA_OPERATOR_ID?.trim() ?? "";

export default function AuraCasino() {
  const { category, gameId } = useParams();
  const token = localStorage.getItem("client-token") ?? "";
  const indianGame = category === "indian" ? indianCasinoGames.find((game) => game.id === gameId) : undefined;
  const lotteryGame = category === "lottery" ? lotteryGames.find((game) => game.id === gameId) : undefined;
  const game = indianGame ?? lotteryGame;
  const frameUrl = indianGame
    ? buildAuraCasinoUrl(baseUrl, token, operatorId, indianGame.id)
    : lotteryGame
      ? buildAuraLaunchUrl(baseUrl, token, operatorId, lotteryGame.launchId)
      : category === "lobby" ? buildAuraLobbyUrl(baseUrl, token, operatorId) : "";

  return (
    <main className="aura-casino">
      <div className="aura-casino__header">
        <h1>{game?.name ?? "Aura Casino"}</h1>
        <Link to="/main/casino">Back to Casino</Link>
      </div>
      {category ? (
        !game && category !== "lobby" ? <p className="aura-casino__message">Game not found.</p> :
        frameUrl ? <iframe className="aura-casino__frame" src={frameUrl} title={`${game?.name ?? "Aura Casino lobby"} game`} allow="autoplay; fullscreen" allowFullScreen /> :
        <p className="aura-casino__message">{!baseUrl || !operatorId ? "Aura Casino configuration is missing." : "Unable to load Aura Casino. Please log in again."}</p>
      ) : (
        <>
          <section className="aura-casino__section">
            <h2>Indian Casino</h2>
            <div className="aura-casino__grid">
              {indianCasinoGames.map((item) => (
                <Link className="aura-casino__card" to={`/main/aura-casino/indian/${item.id}`} key={item.id}>
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>
          </section>
          <section className="aura-casino__section">
            <h2>Crash Games</h2>
            <div className="aura-casino__grid">
              {lotteryGames.map((item) => (
                <Link className="aura-casino__card" to={`/main/aura-casino/lottery/${item.id}`} key={item.id}>
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>
          </section>
          <Link className="aura-casino__lobby-link" to="/main/aura-casino/lobby">Open Aura Lobby</Link>
        </>
      )}
    </main>
  );
}
