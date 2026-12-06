import CardComp from "../VideoSection/CardComp";

const winners: Record<string, Record<string, string>> = {
  "58": { "1": "Player 8", "2": "Player 9", "3": "Player 10", "4": "Player 11" },
  "59": { "11": "Player A", "21": "Player B", "0": "Tie" },
  "70": { "1": "Player", "2": "Banker", "3": "Tie" },
};

export default function AdditionalCasinoResult({ gameId, result }: { gameId: string; result: any[] }) {
  const row = result?.[0];
  if (!row) return null;
  const rawCards = String(row.cards || "").split(",");
  const groups = gameId === "58"
    ? [8, 9, 10, 11].map((player, index) => ({
        label: `Player ${player}`,
        cards: rawCards.filter((_, cardIndex) => cardIndex % 4 === index),
      }))
    : gameId === "59"
      ? [
          { label: "Player A", cards: rawCards.slice(0, 2) },
          { label: "Player B", cards: rawCards.slice(2, 4) },
          { label: "Board", cards: rawCards.slice(4, 9) },
        ]
      : [
          { label: "Player", cards: [rawCards[0], rawCards[2], rawCards[4]] },
          { label: "Banker", cards: [rawCards[1], rawCards[3], rawCards[5]] },
        ];

  return (
    <div className="casino-result-modal">
      <div className="casino-result-round-id"><b>Round Id: </b>{row.mid}</div>
      <div className="casino-result-desc"><b>Winner: </b>{winners[gameId]?.[String(row.win)] || row.newdesc || row.desc || row.win}</div>
      {groups.map((group) => {
        const shown = group.cards.filter((card) => card && card !== "0" && card !== "1");
        return shown.length > 0 && <div className="three-card-result-container" key={group.label}>
          <div className="text-center">{group.label}</div>
          <div className="three-card-result">{shown.map((card, index) => <CardComp key={index} shown={true} card={card} />)}</div>
        </div>;
      })}
      {row.newdesc && <div className="casino-result-desc">{row.newdesc}</div>}
    </div>
  );
}
