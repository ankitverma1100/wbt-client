import { CasinoTile, type GameProps } from "../CasinoUi";

const DT20 = ({ odds, setBetState, setOpen, scrollToBet, setTimer, setIsBetModal }: GameProps) => {
  const t2 = odds?.t2 || [];

  const handleClick = (row: any) => {
    setBetState &&
      setBetState((prev: any) => ({
        ...prev,
        nation: row?.nation,
        casinoName: 2,
        isBack: true,
        odds: Number(row?.rate),
        selectionId: row?.sid,
        colorName: "back",
      }));
    setOpen(true);
    scrollToBet?.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setIsBetModal(true);
    setTimer(10);
  };

  // Dragon / Tie / Tiger. The lock checks mirror the previous implementation.
  const tiles = [
    { row: t2?.[0], locked: t2?.[2]?.gstatus == "0" },
    { row: t2?.[2], locked: t2?.[2]?.gstatus == "0" },
    { row: t2?.[1], locked: t2?.[1]?.gstatus == "0" },
  ];

  return (
    <div className="casino-table ant-casino-tiles cols-3">
      {tiles.map(({ row, locked }, index) => (
        <CasinoTile
          key={index}
          rate={row?.rate}
          label={row?.nation}
          pnl={row?.pnl}
          locked={locked}
          onClick={() => row?.gstatus != "0" && handleClick(row)}
        />
      ))}
    </div>
  );
};

export default DT20;
