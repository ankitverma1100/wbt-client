import { useParams } from "react-router-dom";
import { useGetCasinoMyBetQuery } from "../../../store/service/userServices/userServices";

const MybetCasino = () => {
  const { id } = useParams();
  const { data: betList } = useGetCasinoMyBetQuery(
    { tableId: id ?? "", isGameCompleted: false, sportId: 5015 },
    { pollingInterval: 1500, refetchOnMountOrArgChange: true }
  );
  const rows = betList?.data ?? [];

  return (
    <div className="my-bets">
      <div className="table-responsive w-100">
        <table className="table mb-0">
          <thead>
            <tr>
              <th>Name</th>
              <th className="text-end">Odds</th>
              <th className="text-end">Stake</th>
              <th className="text-end">P/L</th>
            </tr>
          </thead>
          <tbody>
            {rows.length ? (
              rows.map((items: any, index: number) => (
                <tr key={index} className={typeof items?.back === "boolean" ? (items.back ? "bet-row-back" : "bet-row-lay") : ""}>
                  <td>{items?.selectionName}</td>
                  <td className="text-end">{items?.odds?.toFixed(2)}</td>
                  <td className="text-end">{items?.stake}</td>
                  <td className="text-end">{items?.pnl}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="text-center">
                  No bets
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MybetCasino;
