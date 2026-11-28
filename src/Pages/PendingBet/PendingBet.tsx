import { useEffect } from "react";
import moment from "moment";
import { useGetUserLiabilityMutation } from "../../store/service/userServices/userServices";
import ReportCard from "../../Common/uc/ReportCard";

const SECTIONS = [
  { title: "Match Bets", marketType: "Odds" },
  { title: "Toss Bets", marketType: "TOSS" },
  { title: "Fancy Bets", marketType: "Fancy" },
];

const modeLabel = (item: any) =>
  item?.marketType === "Fancy" ? (item?.back ? "YES" : "NO") : item?.back ? "L" : "K";

const PendingBet = () => {
  const [trigger, { data: ledgerData, isLoading }] = useGetUserLiabilityMutation();

  useEffect(() => {
    trigger();
  }, []);

  return (
    <ReportCard title="Pending Bets" mainMenu>
      {SECTIONS.map((section) => {
        const rows =
          ledgerData?.data?.filter((item: any) => item?.marketType === section.marketType) ??
          [];
        return (
          <div key={section.marketType} className="mb-3 report-section">
            <div className="matched-bet-title">
              {section.title} ({rows.length})
            </div>
            <div className="table-responsive">
              <table className="table table-bordered table-striped mb-0 current-bet-table">
                <thead>
                  <tr>
                    <th>Team</th>
                    <th className="text-end">Run</th>
                    <th className="text-end">Amt</th>
                    <th className="text-center">Mode</th>
                    <th className="report-date">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading ? (
                    <tr>
                      <td colSpan={5} className="text-center">
                        Loading...
                      </td>
                    </tr>
                  ) : rows.length ? (
                    rows.map((items: any, index: number) => (
                      <tr key={index} className={items?.back ? "back" : "lay"}>
                        <td>{items?.matchName}</td>
                        <td className="text-end">{items?.odds}</td>
                        <td className="text-end">{items?.stake}</td>
                        <td className="text-center">{modeLabel(items)}</td>
                        <td className="report-date text-nowrap">
                          {moment(items?.date).format("DD-MM-YYYY hh:mm:ss A")}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="text-center">
                        No records found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </ReportCard>
  );
};

export default PendingBet;
