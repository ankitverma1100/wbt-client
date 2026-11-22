import { CasinoOddsBox, CasinoBook, CasinoTile, type GameProps } from "../CasinoUi";

const SuitIcons = ({ red }: { red: boolean }) =>
  red ? (
    <span className="ant-suit-icons">
      <img src="/card/suits/heart.png" alt="heart" />
      <img src="/card/suits/diamond.png" alt="diamond" />
    </span>
  ) : (
    <span className="ant-suit-icons">
      <img src="/card/suits/spade.png" alt="spade" />
      <img src="/card/suits/club.png" alt="club" />
    </span>
  );

const Lucky7 = ({ odds, setBetState, setOpen, scrollToBet, setTimer, setIsBetModal }: GameProps) => {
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

  const tile = (index: number, label?: React.ReactNode) => (
    <CasinoTile
      rate={t2?.[index]?.rate}
      label={label ?? t2?.[index]?.nation}
      pnl={t2?.[index]?.pnl}
      locked={t2?.[index]?.gstatus == "0"}
      onClick={() => t2?.[index]?.gstatus != "0" && handleClick(t2?.[index])}
    />
  );

  return (
    <>
      <div className="casino-table ant-casino-tiles lucky7-main">
        {tile(0)}
        <div className="ant-casino-tile lucky7-card">
          <div className="ant-casino-tile-rate">&nbsp;</div>
          <CasinoOddsBox
            className="lucky7-card-box"
            onClick={() => t2?.[2]?.gstatus != "0" && handleClick(t2?.[2])}>
            <img src="/card/7.jpg" alt="7" />
          </CasinoOddsBox>
          <CasinoBook value="" />
        </div>
        {tile(1)}
      </div>
      <div className="casino-table ant-casino-tiles cols-4">
        {tile(2)}
        {tile(3)}
        {tile(4, <SuitIcons red />)}
        {tile(5, <SuitIcons red={false} />)}
      </div>
    </>
  );
};

export default Lucky7;
