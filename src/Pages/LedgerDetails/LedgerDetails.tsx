import { useEffect } from "react";
import type { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import moment from "moment";
import { useGetLedgerBetDetailsMutation } from "../../store/service/userServices/userServices";
import ReportCard from "../../Common/uc/ReportCard";

const pnlClass = (value: number) => (value >= 0 ? "text-success" : "text-danger");

const BetTable = ({
  title,
  headers,
  children,
  empty,
}: {
  title: string;
  headers: string[];
  children: ReactNode;
  empty: boolean;
}) => (
  <div className="mb-3 report-section">
    <div className="matched-bet-title">{title}</div>
    <div className="table-responsive">
      <table className="table table-bordered table-striped mb-0">
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header} className="text-center">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {empty ? (
            <tr>
              <td colSpan={headers.length} className="text-center">
                No bets
              </td>
            </tr>
          ) : (
            children
          )}
        </tbody>
      </table>
    </div>
  </div>
);

const LedgerDetails = () => {
  const { id } = useParams();
  const [betTrigger, { data: ledgerBetData }] = useGetLedgerBetDetailsMutation();

  useEffect(() => {
    betTrigger({ matchId: Number(id) || 0 });
  }, [id]);

  const details = ledgerBetData?.data;
  const matchBets = details?.matchBets ?? [];
  const tossBets = details?.tossBets ?? [];
  const sessionBets = details?.sessionBets ?? [];

  const summary = [
    { label: "Match Plus Minus", value: details?.matchWon },
    { label: "Toss Plus Minus", value: details?.tossWon },
    { label: "Fancy Plus Minus", value: details?.sessionWon },
    { label: "Total Commission", value: details?.totalCommission },
    { label: "Net Plus Minus", value: details?.totalWon },
  ];

  return (
    <ReportCard
      title="Ledger Details"
      mainMenu
      actions={
        <Link to="/main/ledger" className="btn btn-sm btn-outline-light report-back-btn">
          <i className="fas fa-arrow-left me-1" />
          Back
        </Link>
      }>
      <BetTable
        title="Match Bets"
        headers={["Team Name", "Rate", "Amount", "Mode", "Won By", "P&L"]}
        empty={!matchBets.length}>
        {matchBets.map((items: any, index: number) => (
          <tr key={index}>
            <td className="text-center">{items?.selectionName}</td>
            <td className="text-center">{Number(items?.rate * 100)?.toFixed(2)}</td>
            <td className="text-center">{items?.amount}</td>
            <td className="text-center">{items?.mode}</td>
            <td className="text-center">{details?.wonBy}</td>
            <td className={`text-center ${pnlClass(items?.netPnl)}`}>
              {items?.netPnl?.toFixed(2)}
            </td>
          </tr>
        ))}
      </BetTable>

      <BetTable
        title="Toss Bets"
        headers={["Team Name", "Rate", "Amount", "Mode", "Won By", "P&L"]}
        empty={!tossBets.length}>
        {tossBets.map((items: any, index: number) => (
          <tr key={index}>
            <td className="text-center">{items?.selectionName}</td>
            <td className="text-center">{items?.rate}</td>
            <td className="text-center">{items?.amount}</td>
            <td className="text-center">{items?.mode}</td>
            <td className="text-center">{details?.wonBy}</td>
            <td className={`text-center ${pnlClass(items?.netPnl)}`}>
              {items?.netPnl?.toFixed(2)}
            </td>
          </tr>
        ))}
      </BetTable>

      <BetTable
        title="Fancy Bets"
        headers={["Runner", "Date", "Rate", "Run", "Amount", "Mode", "Result", "P&L"]}
        empty={!sessionBets.length}>
        {sessionBets.map((items: any, index: number) => (
          <tr key={index}>
            <td className="text-center">{items?.selectionName}</td>
            <td className="text-center text-nowrap">{moment().format("DD-MM-YYYY")}</td>
            <td className="text-center">{items?.rate}</td>
            <td className="text-center">{items?.run}</td>
            <td className="text-center">{items?.amount}</td>
            <td className="text-center">{items?.mode}</td>
            <td className="text-center">{items?.declared}</td>
            <td className={`text-center ${pnlClass(items?.netPnl)}`}>{items?.netPnl}</td>
          </tr>
        ))}
      </BetTable>

      <div className="ledger-summary">
        {summary.map((item) => {
          const value = Number(item.value || 0);
          const tone = value > 0 ? "text-success" : value < 0 ? "text-danger" : "";
          return (
            <div key={item.label} className="ledger-summary-item">
              <div className="ledger-summary-label">{item.label}</div>
              <div className={`ledger-summary-value ${tone}`}>
                {value === 0
                  ? "0/- Coins."
                  : `You ${value > 0 ? "Won" : "Lost"} ${Math.abs(value)}/- Coins.`}
              </div>
            </div>
          );
        })}
      </div>
    </ReportCard>
  );
};

export default LedgerDetails;
