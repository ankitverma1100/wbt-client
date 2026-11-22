/* eslint-disable @typescript-eslint/no-explicit-any */

import "../../uc/GameDetailPage.css";
import "./style.scss";
import TvSection from "./TvSection";
import Bookmaker from "./Bookmaker";
import Session from "./Session";
import {
  useActiveMatchQuery,
  useGetIpfyQuery,
  useOddsDataQuery,
} from "../../store/service/odds/oddsServices";
import { useParams } from "react-router-dom";
import MatchBets from "./MatchBets";
import { useEffect, useRef, useState } from "react";
import moment from "moment";
import {
  useBetPlacedMutation,
  useGetOddsPnlQuery,
} from "../../store/service/userServices/userServices";
import UcModal from "../../Common/UcModal";
import { useIsDesktop } from "../../Common/uc/useIsDesktop";
import { useMatchBetCount } from "./MatchBets";
import MoreEvent from "./MoreEvent";
import BetplaceMobNew from "./BetplaceMobNew";
import {
  useFancyMinMaxQuery,
  useMarketMinMaxQuery,
} from "../../store/service/helperServices";

const GameDetails = () => {
  const [showFull, setShowFull] = useState(false);
  const [show, setShow] = useState<boolean>(false);
  const [showMsg, setShowMsg] = useState<string>("");
  const [isModalOpen, setisModalOpen] = useState(false);
  const [placeBetData, setPlaceBetData] = useState<any>({
    isFancy: false,
    isBack: false,
    odds: 0,
    stake: 0,
    marketName: "",
    selectionId: 0,
    priceValue: 0,
    placeTime: "",
    marketId: "",
    matchId: "",
    name: "",
    userIp: "",
    mode: "",
    deviceInfo: null,
  });
  const [timer, setTimer] = useState<number>(0);
  const [showTv, setShowTv] = useState(false);
  const [mobileTab, setMobileTab] = useState<"odds" | "matched">("odds");
  const isDesktop = useIsDesktop();
  const matchBetCount = useMatchBetCount();
  const { data: activeMatches } = useActiveMatchQuery();
  const { id } = useParams() as { id: string };
  const { data: oddsData } = useOddsDataQuery(id, { pollingInterval: 1000 });
  const { data: oddsPnl } = useGetOddsPnlQuery(
    { matchId: id ?? "" },
    { pollingInterval: 1000 }
  );
  const [trigger, { data: betplaceData, isLoading }] = useBetPlacedMutation();
  const { data: userIp } = useGetIpfyQuery();

  const { data: marketMinMax } = useMarketMinMaxQuery(id, {
    pollingInterval: 5000,
  });

  const { data: fancyMinMax } = useFancyMinMaxQuery(id, {
    pollingInterval: 5000,
  });

  const amountInputRef = useRef<HTMLInputElement>(null);

  const focusAmountInput = () => {
    if (amountInputRef.current) {
      amountInputRef.current.focus();
    }
  };

  const handleBetData = (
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
  ) => {
    if (!id || !userIp) return;
    if (odds === 0) {
      return;
    }
    setisModalOpen(true);
    setPlaceBetData((prev: any) => ({
      ...prev,
      isFancy,
      isBack,
      odds,
      marketName,
      selectionId: !isFancy ? selectionId : 0,
      priceValue: isFancy ? priceValue : odds,
      marketId: isFancy ? selectionId : marketId,
      name,
      matchId: id,
      userIp: userIp?.ip,
      mode,
      placeTime: moment(date).format("YYYY-MM-DD HH:mm:ss.SSS"),
      deviceInfo: {
        userAgent:
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
        browser: "Chrome",
        device: "Macintosh",
        deviceType: "desktop",
        os: "Windows",
        os_version: "windows-10",
        browser_version: "108.0.0.0",
        orientation: "landscape",
      },
    }));
    setTimer(8);
  };

  useEffect(() => {
    if (betplaceData) {
      if (betplaceData.status) {
        setShowMsg("Bet Successful");
        setisModalOpen(false);
        setShow(true);
        setTimeout(() => {
          setShow(false);
        }, 3000);
        setTimer(0);
        setPlaceBetData({} as any);
        if (amountInputRef.current) {
          amountInputRef.current.value = "";
        }
      } else {
        setShowMsg(betplaceData.message || "Bet Failed");
        setShow(true);
        setisModalOpen(false);
        setTimeout(() => {
          setShow(false);
        }, 3000);
        setPlaceBetData({} as any);
        if (amountInputRef.current) {
          amountInputRef.current.value = "";
        }
      }
    }
  }, [betplaceData]);

  const matchInfo = activeMatches?.data?.find(
    (match: any) => String(match?.matchId) === String(id)
  );
  const displayMessage = oddsData?.Bookmaker?.[0]?.display_message;
  const hasDisplayMessage = !!displayMessage && displayMessage !== "null";
  const tossMarkets =
    oddsData?.Bookmaker?.filter(
      (item: { t: string }) => item?.t?.toLowerCase() === "toss"
    ) ?? [];

  const betSlip = (
    <BetplaceMobNew
      placeBetData={placeBetData}
      setPlaceBetData={setPlaceBetData}
      timer={timer}
      setTimer={setTimer}
      trigger={trigger}
      isLoading={isLoading}
      setisModalOpen={setisModalOpen}
      isModalOpen={isModalOpen}
      betplaceData={betplaceData}
    />
  );

  return (
    <>
      <div className="center-container">
        <div className="detail-page-container">
          <div className="game-header">
            <span>{matchInfo?.matchName || oddsData?.Bookmaker?.[0]?.matchName || "Match"}</span>
            <span className="float-right">
              {matchInfo?.openDate
                ? moment(matchInfo.openDate).format("DD/MM/YYYY hh:mm A")
                : ""}
            </span>
          </div>

          {hasDisplayMessage ? (
            <div className="match-display-message">
              <div className="news-marquee">
                <div className="news-marquee-track">
                  <span>{displayMessage}</span>
                </div>
              </div>
            </div>
          ) : null}

          <ul className="nav nav-tabs d-xl-none menu-tabs">
            <li className="nav-item">
              <button
                type="button"
                className={`nav-link ${mobileTab === "odds" ? "active" : ""}`.trim()}
                onClick={() => setMobileTab("odds")}>
                Odds
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className={`nav-link ${mobileTab === "matched" ? "active" : ""}`.trim()}
                onClick={() => setMobileTab("matched")}>
                Matched Bet ({matchBetCount})
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className={`nav-link ${mobileTab === "odds" && showTv ? "active" : ""}`.trim()}
                onClick={() => {
                  setMobileTab("odds");
                  setShowTv(!showTv);
                }}>
                <i className="fas fa-tv" />
              </button>
            </li>
          </ul>

          <div className={mobileTab === "odds" ? "w-100" : "d-none d-xl-block w-100"}>
            <TvSection
              showTv={showTv}
              showFull={showFull}
              onToggleTv={() => setShowTv(!showTv)}
              onToggleFull={() => setShowFull(!showFull)}
            />

            <Bookmaker
              oddsData={oddsData?.Bookmaker?.filter(
                (item: { t: string }) => item?.t?.toLowerCase() === "bookmaker"
              )}
              handleBetData={handleBetData}
              focusAmountInput={focusAmountInput}
              oddsPnl={oddsPnl?.data}
              minMax={marketMinMax?.data}
              title={"Bookmaker"}
            />
            {tossMarkets.length > 0 && (
              <Bookmaker
                oddsData={tossMarkets}
                handleBetData={handleBetData}
                focusAmountInput={focusAmountInput}
                oddsPnl={oddsPnl?.data}
                minMax={marketMinMax?.data}
                title={"Toss"}
              />
            )}
            <Session
              oddsData={oddsData?.Fancy2}
              handleBetData={handleBetData}
              focusAmountInput={focusAmountInput}
              minMax={fancyMinMax?.data}
            />
            <div className="game-market match-bets-below-session">
              <MatchBets />
            </div>
            <MoreEvent />
          </div>

          <div className={`${mobileTab === "matched" ? "w-100" : "d-none"} d-xl-none`}>
            <MatchBets />
          </div>
        </div>
      </div>

      <div className="sidebar right-sidebar casino-right-sidebar">
        {isDesktop ? betSlip : null}
        <div className="sidebar-box my-bet-container">
          <div className="sidebar-title">
            <h4>My Bet</h4>
          </div>
          {isDesktop ? <MatchBets /> : null}
        </div>
      </div>
      {!isDesktop ? betSlip : null}

      <UcModal open={show} className="bet-result-modal" size="sm">
        <div className="text-center">
          <h3
            className={`mb-3 ${showMsg === "Bet Successful" ? "text-success" : "text-danger"}`}
            style={{ fontSize: 18 }}>
            {showMsg}
          </h3>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setShow(false);
              setTimer(0);
            }}>
            OK
          </button>
        </div>
      </UcModal>
    </>
  );
};

export default GameDetails;
