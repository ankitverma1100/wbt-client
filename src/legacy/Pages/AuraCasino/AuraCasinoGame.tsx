import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import AuraNoticeGate from "../../../Pages/AuraCasino/AuraNotice";
import {
  buildAuraGameUrl,
  getAuraLaunchId,
  resolveAuraGame,
} from "../../../Pages/AuraCasino/auraCasinoData";

/** Aura game iframe sized from its top edge to the bottom of the viewport. */
const AuraFrame = ({ src, title }: { src: string; title: string }) => {
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(600);

  useEffect(() => {
    const fit = () => {
      const top = ref.current?.getBoundingClientRect().top ?? 0;
      setHeight(Math.max(320, window.innerHeight - top));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  return (
    <iframe
      ref={ref}
      src={src}
      title={title}
      allow="autoplay; fullscreen"
      allowFullScreen
      style={{ display: "block", width: "100%", height, border: 0, background: "#000" }}
    />
  );
};

/**
 * Classic-UI Aura game page. Same launch URL and "Do you agree?" points notice
 * as the new UI (Pages/AuraCasino/AuraCasinoGame.tsx).
 */
const LegacyAuraCasinoGame = () => {
  const { gameId = "" } = useParams();
  const id = decodeURIComponent(gameId);
  const game = resolveAuraGame(id);
  const token = localStorage.getItem("client-token") || "";
  const src = buildAuraGameUrl(token, getAuraLaunchId(game) || id);

  return (
    // Keyed by game so switching tables asks again
    <AuraNoticeGate key={id}>
      {src ? (
        <AuraFrame key={src} src={src} title={game?.name || "Aura Casino"} />
      ) : (
        <div className="p-4 text-center">Unable to load Aura Casino. Please log in again.</div>
      )}
    </AuraNoticeGate>
  );
};

export default LegacyAuraCasinoGame;
