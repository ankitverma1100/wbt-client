import { CasinoOddsBox, CasinoBook, CasinoTile, type GameProps } from "../CasinoUi";

const AAA = ({ odds, setBetState, setOpen, scrollToBet, setTimer, setIsBetModal }: GameProps) => {
  const t2 = odds?.t2 || [];

  const handleClick = (row: any, isBack: boolean) => {
    setBetState &&
      setBetState((prev: any) => ({
        ...prev,
        nation: row?.nation,
        casinoName: 2,
        isBack,
        odds: isBack ? Number(row?.b1) : Number(row?.l1),
        selectionId: row?.sid,
        colorName: "back",
        matchId: "56",
      }));
    setOpen(true);
    scrollToBet?.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setIsBetModal(true);
    setTimer(10);
  };

  const players = ["A", "B", "C"].map((letter, index) => ({ letter, row: t2?.[index] }));
  const findByNation = (match: (nation: string) => boolean) =>
    t2.find((item: any) => match(String(item?.nation ?? "")));
  const extras = [
    { key: "even", label: "Even", row: findByNation((n) => n === "Even") },
    { key: "odd", label: "Odd", row: findByNation((n) => n === "Odd") },
    {
      key: "red",
      label: (
        <span className="ant-suit-icons">
            <img src="/card/suits/heart.png" alt="heart" />
            <img src="/card/suits/diamond.png" alt="diamond" />
          </span>
      ),
      row: findByNation((n) => n.toLowerCase() === "red"),
    },
    {
      key: "black",
      label: (
        <span className="ant-suit-icons">
            <img src="/card/suits/spade.png" alt="spade" />
            <img src="/card/suits/club.png" alt="club" />
          </span>
      ),
      row: findByNation((n) => n.toLowerCase() === "black"),
    },
  ];

  return (
    <>
      <div className="casino-table ant-casino-tiles cols-3 aaa-main">
        {players.map(({ letter, row }) => {
          const active = row?.gstatus == "ACTIVE";
          return (
            <div key={letter} className="ant-casino-tile">
              <div className="ant-casino-tile-rate">
                <b>{letter}.</b> {row?.nation}
              </div>
              <div className="aaa-back-lay">
                <CasinoOddsBox side="back" locked={!active} onClick={() => handleClick(row, true)}>
                  <span className="casino-odds">{active ? row?.b1 : "0.00"}</span>
                </CasinoOddsBox>
                <CasinoOddsBox side="lay" locked={!active} onClick={() => handleClick(row, false)}>
                  <span className="casino-odds">{active ? row?.l1 : "0.00"}</span>
                </CasinoOddsBox>
              </div>
              <CasinoBook value={row?.pnl} />
            </div>
          );
        })}
      </div>
      <div className="casino-table ant-casino-tiles cols-4">
        {extras.map(({ key, label, row }) => (
          <CasinoTile
            key={key}
            rate={row?.b1 ?? 0}
            label={label}
            pnl={row?.pnl}
            locked={row?.gstatus !== "ACTIVE"}
            onClick={() => handleClick(row, true)}
          />
        ))}
      </div>
    </>
  );
};

export default AAA;
