import { CasinoList, CasinoOddsBox, type GameProps } from "../CasinoUi";

const AndarBhar = ({ odds, setBetState, setOpen, scrollToBet, setTimer, setIsBetModal }: GameProps) => {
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
    scrollToBet?.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setIsBetModal(true);
    setOpen(true);
    setTimer(10);
  };

  const rows = [
    { key: "andar", name: "Ander", row: t2[0] },
    { key: "bahar", name: "Bahar", row: t2[13] },
  ];

  return (
    <CasinoList
      headers={[{ label: "Back", side: "back" }]}
      rows={rows.map(({ key, name, row }) => ({
        key,
        name,
        pnl: row?.pnl,
        boxes: [
          <CasinoOddsBox
            key="back"
            locked={!row?.gstatus}
            onClick={() => row?.gstatus && handleClick(row)}>
            <span className="casino-odds">{row?.rate}</span>
          </CasinoOddsBox>,
        ],
      }))}
    />
  );
};

export default AndarBhar;
