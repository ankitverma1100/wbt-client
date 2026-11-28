import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import moment from "moment";
import {
  useGetBetListLedgerMutation,
  useGetLedgerDetailsMutation,
} from "../../store/service/userServices/userServices";
import ReportCard from "../../Common/uc/ReportCard";
import UcModal from "../../Common/UcModal";
import ModalsContent from "./ModalsContent";

const Ledger = () => {
  const [casinoDate, setCasinoDate] = useState("");
  const [sportName, setSportName] = useState("");
  const [open, setOpen] = useState(false);
  const [showMatchBet, setShowMatchBet] = useState(false);
  const [casinoDataShow, setCasinoDataShow] = useState(false);
  const [trigger, { data: ledgerData, isLoading }] = useGetLedgerDetailsMutation();
  const [getCasinoLedger, { data: casinoLedger }] = useGetBetListLedgerMutation();

  useEffect(() => {
    trigger({});
  }, []);

  const handleClose = () => setOpen(false);
  const handleOpen = (matchId: number | undefined, name: string, date: string) => {
    setSportName(name);
    setCasinoDate(date);
    if (matchId !== 0) {
      setOpen(true);
      setCasinoDataShow(true);
      getCasinoLedger({ date: moment(date, "DD.MM.YYYY").format("YYYY-MM-DD") });
    }
  };

  const rows = ledgerData?.data || [];

  const formatDate = (date: string) =>
    moment(date, ["DD.MM.YYYY", "YYYY-MM-DD"]).format("DD-MM-YYYY");

  const entryLink = (items: any) => {
    const isCasinoLedger = items?.wonBy === "Ledger";
    return {
      to: isCasinoLedger ? "#" : `/main/ledgerDetails/${items?.matchId}`,
      onClick: (event: React.MouseEvent) => {
        if (!isCasinoLedger) return;
        event.preventDefault();
        handleOpen(items?.matchId, items?.remark, items?.date);
      },
    };
  };

  return (
    <ReportCard title="My Ledger" mainMenu>
      {/* Phones: one compact card per entry so amounts are never cut off. */}
      <div className="ledger-cards d-md-none">
        {isLoading ? (
          <div className="ledger-card-empty">Loading...</div>
        ) : rows.length ? (
          rows.map((items: any, index: number) => {
            const won = Number(items?.won) || 0;
            const lost = Number(items?.lost) || 0;
            const balance = Number(items?.balance) || 0;
            return (
              <Link key={index} className="ledger-card" {...entryLink(items)}>
                <div className="ledger-card-main">
                  <span className="ledger-card-title">{items?.remark}</span>
                  <span className="ledger-card-meta">
                    {formatDate(items?.date)}
                    {items?.wonBy ? ` · ${items.wonBy}` : ""}
                  </span>
                </div>
                <div className="ledger-card-amounts">
                  <span className={won ? "text-success" : lost ? "text-danger" : ""}>
                    {won ? `+${won}` : lost ? `-${lost}` : "0"}
                  </span>
                  <span
                    className={`ledger-card-balance ${
                      balance >= 0 ? "text-success" : "text-danger"
                    }`}>
                    {balance.toFixed(2)}
                  </span>
                </div>
              </Link>
            );
          })
        ) : (
          <div className="ledger-card-empty">No records found</div>
        )}
      </div>

      <div className="table-responsive d-none d-md-block">
        <table className="table table-bordered table-striped ledger-table mb-0">
          <thead>
            <tr>
              <th>Description</th>
              <th className="text-center">Won By</th>
              <th className="text-end">Won</th>
              <th className="text-end">Lost</th>
              <th className="text-end">Hisab</th>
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
              rows.map((items: any, index: number) => {
                return (
                  <tr key={index}>
                    <td>
                      <Link {...entryLink(items)}>
                        {items?.remark} ({formatDate(items?.date)})
                      </Link>
                    </td>
                    <td className="text-center">{items?.wonBy}</td>
                    <td className="text-end text-success">{items?.won}</td>
                    <td className="text-end text-danger">{items?.lost}</td>
                    <td
                      className={`text-end fw-bold ${
                        items?.balance >= 0 ? "text-success" : "text-danger"
                      }`}>
                      {items?.balance?.toFixed(2)}
                    </td>
                  </tr>
                );
              })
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

      <UcModal
        open={open}
        title={`Casino Bets Records ${moment(casinoDate, "DD.MM.YYYY").format(
          "YYYY-MM-DD"
        )}`}
        onClose={() => {
          if (showMatchBet) setShowMatchBet(false);
          else setOpen(false);
        }}
        size="lg">
        <ModalsContent
          sportName={sportName}
          handleClose={handleClose}
          casinoData={casinoLedger?.data}
          casinoDataShow={casinoDataShow}
          casinoDate={casinoDate}
          setShowMatchBet={setShowMatchBet}
          showMatchBet={showMatchBet}
        />
      </UcModal>
    </ReportCard>
  );
};

export default Ledger;
