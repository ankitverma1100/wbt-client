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

  const [trigger, { data }] = useGetFancyBookMutation();

  const handleOk = () => {
    setIsModalOpen(!isModalOpen);
  };

  const handleShowFancyBook = (fancyId: string) => {
    trigger({ matchId: id ?? "", fancyId: fancyId });
    setIsModalOpen(!isModalOpen);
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
                        onClick={() => handleShowFancyBook(session?.sid)}>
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
        title="Fancy Book"
        onClose={handleOk}
        className="session-book-modal"
        size="sm">
        <table className="table table-bordered mb-0 session-book-table">
          <thead>
            <tr>
              <th className="text-center">Run</th>
              <th className="text-center">P&amp;L</th>
            </tr>
          </thead>
          <tbody>
            {data && data?.data?.length > 0 ? (
              data.data.map((item: any, index: number) => (
                <tr key={index}>
                  <td className="text-center">{item?.odds}</td>
                  <td
                    className={`text-center fw-bold ${
                      item?.pnl > 0 ? "text-success" : "text-danger"
                    }`}>
                    {item?.pnl}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="text-center" colSpan={2}>
                  No Data Found!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </UcModal>
    </>
  );
};

export default Session;
