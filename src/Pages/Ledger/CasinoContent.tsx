import type { FC } from "react";
import { useState } from "react";
import CasinoBetLedger from "./CasinoBetLedger";

interface Props {
  casinoData: any;
  handleClose: () => void;
  casinoDate: string;
  setShowMatchBet: React.Dispatch<React.SetStateAction<boolean>>;
  showMatchBet: boolean;
}

const CasinoContent: FC<Props> = ({
  casinoData,
  handleClose,
  setShowMatchBet,
  showMatchBet,
}) => {
  const [casinoBetData, setCasinoBetData] = useState([]);

  const handleMatchBet = (name: string) => {
    setShowMatchBet(true);
    const casinoBetList = casinoData?.dataAndBets?.reduce((acc: any, item: any) => {
      if (item?.name === name) acc[item?.name] = item?.betList;
      return acc;
    }, {});
    setCasinoBetData(casinoBetList?.[name] || []);
  };

  const totalWon = Number(casinoData?.totalWon || 0);

  return (
    <div>
      {showMatchBet && <CasinoBetLedger ledgerData={casinoBetData} />}

      <table className="table table-bordered mb-2">
        <tbody>
          {casinoData?.dataAndBets?.map((items: any, index: number) => (
            <tr
              key={index}
              className="pointer"
              onClick={() => handleMatchBet(items?.name)}>
              <td className="text-primary">{items?.name}</td>
              <td
                className={`text-end ${items?.pnl > 0 ? "text-success" : "text-danger"}`}>
                {items?.pnl > 0 ? "WON coins" : "LOST coins"} : {items?.pnl}
              </td>
            </tr>
          ))}
          <tr>
            <td>Total Commission</td>
            <td className="text-end">{casinoData?.totalCommission || 0}</td>
          </tr>
          <tr>
            <td>{totalWon >= 0 ? "WON Coins" : "LOST Coins"}</td>
            <td className={`text-end fw-bold ${totalWon >= 0 ? "text-success" : "text-danger"}`}>
              {casinoData?.totalWon}
            </td>
          </tr>
        </tbody>
      </table>

      <div className="text-end">
        <button type="button" className="btn btn-danger" onClick={handleClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default CasinoContent;
