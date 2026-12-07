import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { store } from "../../store";
import { oddsData } from "./oddsServices";

export function useOddsSocket(eventId?: string) {
  const [live, setLive] = useState(false);
  useEffect(() => {
    if (!eventId || !import.meta.env.VITE_ODDS_SOCKET_URL) return;
    const socket = io(import.meta.env.VITE_ODDS_SOCKET_URL, { transports: ["polling", "websocket"] });
    const put = (data: oddsResponse) => store.dispatch(oddsData.util.upsertQueryData("oddsData", eventId, data));
    socket.on("connect", () => socket.emit("subscribe:event", eventId, (ack: {status?: string; snapshot?: oddsResponse}) => {
      if (ack?.status === "ok" && ack.snapshot) { put(ack.snapshot); setLive(true); }
    }));
    socket.on("disconnect", () => setLive(false));
    socket.on("connect_error", () => setLive(false));
    socket.on("tick", (message: {eventId?: string; data?: oddsResponse}) => {
      if (String(message?.eventId) === String(eventId) && message.data) put(message.data);
    });
    return () => { socket.disconnect(); setLive(false); };
  }, [eventId]);
  return live;
}
