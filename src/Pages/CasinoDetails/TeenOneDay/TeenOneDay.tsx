import { useGetCasinoLabilityQuery } from "../../../store/service/userServices/userServices";
import { CasinoList, CasinoOddsBox, type GameProps } from "../CasinoUi";

const TeenOneDay = ({
  odds,
  setBetState,
  setOpen,
  scrollToBet,
  setTimer,
  t1,
  setIsBetModal,
}: GameProps) => {
  const rows: any[] = odds?.t1 || [];
  const { data } = useGetCasinoLabilityQuery(
    { roundId: t1?.mid || "" },
    { pollingInterval: 1000 }
  );

  const handleClick = (item: any, rate: any, color: "back" | "lay") => {
    setBetState?.((prev: any) => ({
      ...prev,
      nation: item?.nation,
      casinoName: 2,
      isBack: color === "back",
      odds: Number(rate),
      selectionId: item?.sectionId,
      colorName: color,
    }));
    scrollToBet?.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setIsBetModal(true);
    setOpen(true);
    setTimer(10);
  };

  return (
    <CasinoList
      headers={[
        { label: "Back", side: "back" },
        { label: "Lay", side: "lay" },
      ]}
      rows={rows.map((item, index) => {
        const suspended = item?.gstatus === "SUSPENDED";
        const pnl = data?.data?.find(
          (pnlData: any) => Number(pnlData?.sid) === Number(item?.sectionId)
        )?.liability;
        return {
          key: index,
          name: item?.nation,
          pnl: pnl?.toFixed(2),
          boxes: [
            <CasinoOddsBox
              key="back"
              side="back"
              locked={suspended}
              onClick={() => handleClick(item, item?.b1, "back")}>
              <span className="casino-odds">{item?.b1?.toFixed(2)}</span>
            </CasinoOddsBox>,
            <CasinoOddsBox
              key="lay"
              side="lay"
              locked={suspended}
              onClick={() => handleClick(item, item?.l1, "lay")}>
              <span className="casino-odds">{item?.l1?.toFixed(2)}</span>
            </CasinoOddsBox>,
          ],
        };
      })}
    />
  );
};

export default TeenOneDay;
