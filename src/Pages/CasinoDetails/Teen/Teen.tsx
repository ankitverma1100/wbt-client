import { CasinoList, CasinoOddsBox, type GameProps } from "../CasinoUi";

const Teen = ({ odds, setBetState, setOpen, scrollToBet, setTimer, setIsBetModal }: GameProps) => {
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
    setOpen(true);
    setIsBetModal(true);
    setTimer(10);
  };

  // Both rows lock on the first runner's status, as before.
  const locked = !t2[0]?.gstatus;

  return (
    <CasinoList
      headers={[{ label: "Back", side: "back" }]}
      rows={[t2[0], t2[2]].map((row, index) => ({
        key: index,
        name: row?.nation,
        pnl: row?.pnl,
        boxes: [
          <CasinoOddsBox
            key="back"
            locked={locked}
            onClick={() => row?.gstatus && handleClick(row)}>
            <span className="casino-odds">{row?.rate}</span>
          </CasinoOddsBox>,
        ],
      }))}
    />
  );
};

export default Teen;
