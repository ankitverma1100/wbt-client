import { useParams } from "react-router-dom";
import moment from "moment";
import { useGetBetListBymatchIdQuery } from "../../store/service/userServices/userServices";

const rowTone = (bet: any) => (bet?.back ? "bet-row-back" : "bet-row-lay");

const BetSection = ({
  title,
  headers,
  rows,
}: {
  title: string;
  headers: string[];
  rows: React.ReactNode[];
}) => (
  <div className="matched-bet-section">
    <div className="matched-bet-title">
      {title} ({rows.length})
    </div>
    <div className="table-responsive w-100">
      <table className="table mb-0">
        <thead>
          <tr>
            {headers.map((header, index) => (
              <th key={header} className={index ? "text-end" : ""}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length ? (
            rows
          ) : (
            <tr>
              <td colSpan={headers.length} className="text-center">
                No bets
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

const MatchBets = () => {
  const { id } = useParams();
  const { data } = useGetBetListBymatchIdQuery(
    { matchId: id ?? "", activeBet: true },
    { pollingInterval: 1000 },
  );

  const matchBets = data?.data?.Bookmaker ?? [];
  const tossBets = data?.data?.TOSS ?? [];
  const fancyBets = data?.data?.Fancy2Market ?? [];
  const sessionBets = fancyBets.filter(
    (item: any) => item?.declared === "null" || !item?.declared?.length,
  );
  const completedBets = fancyBets.filter(
    (item: any) => item?.declared !== "null" && item?.declared?.length,
  );

  const teamRows = (bets: any[], prefix: string) =>
    bets.map((bet: any, index: number) => (
      <tr key={`${prefix}-${index}`} className={rowTone(bet)}>
        <td>{bet?.nation}</td>
        <td className="text-end">{bet?.priveValue}</td>
        <td className="text-end">{bet?.amount}</td>
        <td className="text-end">{bet?.back ? "LAGAI" : "KHAI"}</td>
      </tr>
    ));

  return (
    <div className="my-bets">
      <BetSection
        title="Match Bets"
        headers={["Team", "Rate", "Amount", "Mode"]}
        rows={teamRows(matchBets, "match")}
      />
      {tossBets.length ? (
        <BetSection
          title="Toss Bets"
          headers={["Team", "Rate", "Amount", "Mode"]}
          rows={teamRows(tossBets, "toss")}
        />
      ) : null}
      <BetSection
        title="Fancy Bets"
        headers={["Session", "Run", "Rate", "Amount", "Mode"]}
        rows={sessionBets.map((bet: any, index: number) => (
          <tr key={`session-${index}`} className={rowTone(bet)}>
            <td>{bet?.nation}</td>
            <td className="text-end">{bet?.priveValue}</td>
            <td className="text-end">{bet?.rate}</td>
            <td className="text-end">{bet?.amount}</td>
            <td className="text-end">{bet?.back ? "Yes" : "No"}</td>
          </tr>
        ))}
      />
      <BetSection
        title="Completed Fancy Bets"
        headers={[
          "Runner",
          "Run",
          "Rate",
          "Result",
          "Amount",
          "Mode",
          "P&L",
        ]}
        rows={completedBets.map((bet: any, index: number) => (
          <tr key={`completed-${index}`} className={rowTone(bet)}>
            {/* Date sits under the runner name: a separate column ran off phone screens */}
            <td className="completed-runner">
              {bet?.nation}
              <span className="completed-date">
                {moment(bet?.date).format("D MMM, hh:mm A")}
              </span>
            </td>
            <td className="text-end">{bet?.priveValue}</td>
            <td className="text-end">{bet?.rate}</td>
            <td className="text-end">{bet?.declared}</td>
            <td className="text-end">{bet?.amount}</td>
            <td className="text-end">{bet?.back ? "Yes" : "No"}</td>
            <td
              className={`text-end ${
                Number(bet?.netPnl) < 0 ? "text-danger" : "text-success"
              }`}>
              {bet?.netPnl?.toFixed(2)}
            </td>
          </tr>
        ))}
      />
    </div>
  );
};

export const useMatchBetCount = () => {
  const { id } = useParams();
  const { data } = useGetBetListBymatchIdQuery(
    { matchId: id ?? "", activeBet: true },
    { pollingInterval: 1000 },
  );
  return (
    (data?.data?.Bookmaker?.length ?? 0) +
    (data?.data?.TOSS?.length ?? 0) +
    (data?.data?.Fancy2Market?.filter(
      (item: any) => item?.declared === "null" || !item?.declared?.length,
    )?.length ?? 0)
  );
};

export default MatchBets;
