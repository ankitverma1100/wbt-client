import { useState } from "react";
import { BookValue, MarketTitle, OddCell, hasPrice } from "./MarketPrimitives";

interface Props {
  oddsData: BookmakerData[] | undefined;
  handleBetData: (
    isFancy: boolean,
    isBack: boolean,
    odds: number,
    marketName: string,
    selectionId: string,
    priceValue: number,
    marketId: string,
    name: string,
    mode: string,
    date: any
  ) => void;
  focusAmountInput: () => void;
  oddsPnl: OdssPnl[] | undefined;
  minMax: any;
  title: string;
}

const Bookmaker = ({
  oddsData,
  handleBetData,
  focusAmountInput,
  oddsPnl,
  minMax,
  title,
}: Props) => {
  const [collapsed, setCollapsed] = useState(false);
  const filteredBookData = (oddsData || []).filter(Boolean);
  const processedBookData = [...filteredBookData];

  if (processedBookData.length >= 2) {
    const allB1Same = processedBookData.every(
      (item) => item.b1 === processedBookData[0].b1
    );

    if (allB1Same) {
      // ✅ New condition: check if all l1 are also the same
      const allL1Same = processedBookData.every(
        (item) => item.l1 === processedBookData[0].l1
      );

      if (!allL1Same) {
        // If same b1 but different l1, keep the one with higher l1
        const maxL1Index = processedBookData.reduce(
          (maxIdx, curr, idx, arr) => (curr.l1 > arr[maxIdx].l1 ? idx : maxIdx),
          0
        );

        processedBookData.forEach((item, index) => {
          if (index !== maxL1Index) {
            processedBookData[index] = {
              ...item,
              b1: 0,
              l1: 0,
            };
          }
        });
      }
    } else {
      const minB1Index = processedBookData.reduce((minIdx, curr, idx, arr) => {
        const currStatus = curr?.gstatus?.toLowerCase();
        const minStatus = arr[minIdx]?.gstatus?.toLowerCase();

        if (currStatus === "suspended") return minIdx;
        if (minStatus === "suspended") return idx;

        return curr.b1 < arr[minIdx].b1 ? idx : minIdx;
      }, 0);

      processedBookData.forEach((item, index) => {
        if (index !== minB1Index) {
          processedBookData[index] = {
            ...item,
            b1: 0,
            l1: 0,
          };
        }
      });
    }
  }

  const minMaxData = minMax?.find(
    (item: any) => item?.marketid === oddsData?.[0]?.mid
  );

  const rows =
    filteredBookData?.length > 3 ? filteredBookData : processedBookData;

  if (!rows.length) return null;

  return (
    <div
      className={`game-market market-2 ant-market bookmaker-market-table${
        collapsed ? " market-section-collapsed" : ""
      }`}>
      <MarketTitle
        title={title}
        collapsed={collapsed}
        onToggle={() => setCollapsed((value) => !value)}
      />
      <div className="market-header">
        <div className="market-nation-detail">
          <span className="market-nation-name">
            Min: {Number(minMaxData?.minbet || 0)} Max: {minMaxData?.maxbet ?? "-"}
          </span>
        </div>
        <div className="market-odd-box back">
          <b>LAGAI</b>
        </div>
        <div className="market-odd-box lay">
          <b>KHAI</b>
        </div>
      </div>
      <div className="market-body">
        {rows.map((bookmaker, index: number) => {
          const pnlForMarket = oddsPnl?.filter(
            (item) => item?.marketId === bookmaker?.mid
          );
          const oddsPnlData: Record<string, number> = pnlForMarket?.[0]
            ? {
                [pnlForMarket[0].selection1]: pnlForMarket[0].pnl1,
                [pnlForMarket[0].selection2]: pnlForMarket[0].pnl2,
                [pnlForMarket[0].selection3]: pnlForMarket[0].pnl3,
              }
            : {};
          // No back and no lay price is the same as suspended: show the overlay, not "- -"
          const noPrices = !hasPrice(bookmaker?.b1) && !hasPrice(bookmaker?.l1);
          const suspended = bookmaker?.gstatus?.toLowerCase() === "suspended" || noPrices;
          const position = oddsPnlData[parseInt(bookmaker?.sid)] || 0;

          return (
            <div
              key={index}
              className={`market-row ${suspended ? "suspended-row" : ""}`.trim()}
              data-title={suspended ? (noPrices ? "SUSPENDED" : bookmaker?.gstatus) : undefined}>
              <div className="market-nation-detail">
                <span className="market-nation-name">{bookmaker.nation}</span>
                <BookValue value={position} />
              </div>
              <OddCell
                className="market-odd-box back"
                odd={suspended ? undefined : bookmaker?.b1}
                onClick={() => {
                  if (suspended) return;
                  handleBetData(
                    false,
                    true,
                    bookmaker?.b1,
                    title,
                    bookmaker?.sid,
                    bookmaker?.bs1,
                    bookmaker?.mid,
                    bookmaker?.nation,
                    "LAGAI",
                    new Date()
                  );
                  focusAmountInput();
                }}
              />
              <OddCell
                className="market-odd-box lay"
                odd={suspended ? undefined : bookmaker?.l1}
                onClick={() => {
                  if (suspended) return;
                  handleBetData(
                    false,
                    false,
                    bookmaker?.l1,
                    title,
                    bookmaker?.sid,
                    bookmaker?.ls1,
                    bookmaker?.mid,
                    bookmaker?.nation,
                    "KHAI",
                    new Date()
                  );
                  focusAmountInput();
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Bookmaker;
