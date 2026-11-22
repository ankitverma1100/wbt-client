import type { FC } from "react";

interface Props {
  ledgerData: any;
}

const CasinoBetLedger: FC<Props> = ({ ledgerData }) => (
  <div className="mb-2 report-section">
    <div className="matched-bet-title">Bets</div>
    <div className="table-responsive">
      <table className="table table-bordered table-striped mb-0">
        <thead>
          <tr>
            <th>Round Id</th>
            <th className="text-end">Amount</th>
            <th className="text-end">Rate</th>
            <th>Player</th>
            <th>Win</th>
          </tr>
        </thead>
        <tbody>
          {ledgerData?.map((items: any, index: number) => (
            <tr key={index}>
              <td>{items?.marketId}</td>
              <td className="text-end">{items?.amount}</td>
              <td className="text-end">{Number(parseFloat(items.rate).toFixed(2))}</td>
              <td>{items?.selectionName}</td>
              <td>{items?.winner}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default CasinoBetLedger;
