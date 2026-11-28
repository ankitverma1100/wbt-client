import { useParams } from "react-router-dom";
import {
  useGetActiveSessionDataQuery,
  useGetFancyBookMutation,
} from "../../store/service/userServices/userServices";
import UcModal from "../../Common/UcModal";
import { MarketTitle, OddCell } from "./MarketPrimitives";
import { useState } from "react";

interface Fancy2 {
  sid: string;
  srno: number;
  nation: string;
  gstatus: string;
  l1: number;
  ls1: number;
  b1: number;
  bs1: number;
  mid: string;
  maxBet: number;
}

interface OddsData {
  oddsData: Fancy2[] | undefined;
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
  minMax: any;
}

/**
 * Profit / loss for each possible final run of a session, from
 * /enduser/fancy-book. The backend answers "No Data Found" until the player
 * has a bet on that session.
 */
const SessionBookBody = ({ loading, rows }: { loading: boolean; rows: { odds: number; pnl: number }[] }) => {
  if (loading) {
    return (
      <div className="session-book-state">
        <span className="spinner-border spinner-border-sm" role="status" aria-label="Loading" />
        <span>Loading book…</span>
      </div>
    );
  }

  if (!rows.length) {
    return (
      <div className="session-book-state">
        <i className="fas fa-book-open session-book-state__icon" aria-hidden="true" />
        <strong>No bets on this session yet</strong>
        <span>Once you bet, your profit or loss for every run shows here.</span>
      </div>
    );
  }

  return (
    <div className="session-book-list" role="table" aria-label="Profit or loss by run">
      <div className="session-book-row session-book-row--head" role="row">
        <span role="columnheader">Run</span>
        <span role="columnheader">Profit / Loss</span>
      </div>
      {rows.map((item, index) => {
        const pnl = Number(item?.pnl) || 0;
        const tone = pnl > 0 ? "is-win" : pnl < 0 ? "is-loss" : "";
        return (
          <div key={index} className={`session-book-row ${tone}`.trim()} role="row">
            <span role="cell">{item?.odds}</span>
            <span role="cell" className="session-book-pnl">
              {pnl > 0 ? "+" : ""}
              {pnl.toFixed(2)}
            </span>
          </div>
        );
      })}
    </div>
  );
};

const Session = ({
  oddsData,
  handleBetData,
  focusAmountInput,
  minMax,
}: OddsData) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const { id } = useParams() as { id: string };
  const { data: activeSession } = useGetActiveSessionDataQuery(
    {
      matchId: id ?? "",
    },
    { pollingInterval: 20000 }
  );

  const [trigger, { data, isLoading, reset }] = useGetFancyBookMutation();
  const [bookSession, setBookSession] = useState("");

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleShowFancyBook = (fancyId: string, sessionName: string) => {
    reset(); // never flash the previous session's book
    setBookSession(sessionName);
    trigger({ matchId: id ?? "", fancyId: fancyId });
    setIsModalOpen(true);
  };

  const rows = [...(oddsData || [])].sort(
    (a, b) => Number(a.srno) - Number(b.srno)
  );

  return (
    <>
      {rows.length ? (
        <div
          className={`game-market market-6 ant-fancy-market${
            collapsed ? " market-section-collapsed" : ""
          }`}>
          <MarketTitle
            title="Session"
            collapsed={collapsed}
            onToggle={() => setCollapsed((value) => !value)}
          />
          <div className="market-header">
            <div className="market-nation-detail" />
            <div className="market-odd-box lay">
              <b>NOT</b>
            </div>
            <div className="market-odd-box back">
              <b>YES</b>
            </div>
            <div className="fancy-min-max-box" />
          </div>
          <div className="market-body">
            {rows.map((session, index) => {
              const minMaxData = minMax?.find(
                (item: any) => item?.fancyid === session?.sid
              );
              const status = session?.gstatus || "";
              const suspended = status.toLowerCase() === "suspended";
              const ballRunning = !suspended && status.includes("Ball");
              const blocked = suspended || ballRunning;

              return (
                <div key={index} className="fancy-market">
                  <div
                    className={`market-row ${blocked ? "suspended-row" : ""}`.trim()}
                    data-title={blocked ? status : ""}>
                    <div className="market-nation-detail">
                      <span className="market-nation-name">{session.nation}</span>
                      <button
                        type="button"
                        className="btn btn-sm fancy-book-btn"
                        onClick={() => handleShowFancyBook(session?.sid, session?.nation)}>
                        Book
                      </button>
                    </div>
                    <OddCell
                      className="market-odd-box lay"
                      odd={blocked ? undefined : session.l1}
                      volume={session.ls1}
                      onClick={() => {
                        if (suspended) return;
                        handleBetData(
                          true,
                          false,
                          session?.l1,
                          "Fancy2",
                          session?.sid,
                          session?.ls1,
                          session?.mid,
                          session?.nation,
                          "No",
                          new Date()
                        );
                        focusAmountInput();
                      }}
                    />
                    <OddCell
                      className="market-odd-box back"
                      odd={blocked ? undefined : session.b1}
                      volume={session.bs1}
                      onClick={() => {
                        if (suspended) return;
                        handleBetData(
                          true,
                          true,
                          session?.b1,
                          "Fancy2",
                          session?.sid,
                          session?.bs1,
                          session?.mid,
                          session?.nation,
                          "Yes",
                          new Date()
                        );
                        focusAmountInput();
                      }}
                    />
                    <div className="fancy-min-max-box">
                      <div className="fancy-min-max">
                        <span className="w-100 d-block">Max:</span>
                        <span className="w-100 d-block">
                          {minMaxData?.maxbet ?? "-"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      <UcModal
        open={isModalOpen}
        title={
          <span className="session-book-heading">
            <span className="session-book-heading__label">Session book</span>
            {bookSession ? <span className="session-book-heading__name">{bookSession}</span> : null}
          </span>
        }
        onClose={handleOk}
        className="session-book-modal"
        size="sm">
        <SessionBookBody loading={isLoading} rows={data?.status ? data?.data ?? [] : []} />
      </UcModal>
    </>
  );
};

export default Session;
