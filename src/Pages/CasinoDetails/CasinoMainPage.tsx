import { tableIdtoUrl } from "./Constant";
import { useParams } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import moment from "moment";
import "./casino.scss";
import { useOdds } from "./UseOdds";
import CasinoHead from "./CasinoHead/CasinoHead";
import UcModal from "../../Common/UcModal";
import { useIsDesktop } from "../../Common/uc/useIsDesktop";
import "../../uc/CasinoGamePage.css";
import VideoSection from "./VideoSection/VideoSection";
import Lucky7 from "./Lucky7/Lucky7";
import LastResult from "./LastResult/LastResult";
import AAA from "./AAA/AAA";
import Teen from "./Teen/Teen";
import DT20 from "./DT20/DT20";
import MybetCasino from "./MybetCasino/MybetCasino";
import AndarBhar from "./AndarBhar/AndarBhar";
import AllBets from "./AllBets";
import { useGetCasinoMyBetQuery } from "../../store/service/userServices/userServices";
import TeenOneDay from "./TeenOneDay/TeenOneDay";
import DT2 from "./DT2/DT2";
import CasinoBetModal from "./CasinoBetModal";

const CasinoMainPage = () => {
  const betSectionRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [timer, setTimer] = useState<number>(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBetModal, setIsBetModal] = useState(false);
  const [mobileTab, setMobileTab] = useState<"game" | "bets">("game");
  const isDesktop = useIsDesktop();

  const { id } = useParams();
  if (!id) return null;
  var curr = new Date();
  curr.setDate(curr.getDate() + 3);
  const pTime = moment(curr).format("YYYY-MM-DD HH:mm:ss.SSS");
  const [betState, setBetState] = useState({
    nation: "",
    casinoName: 0,
    isBack: true,
    odds: null,
    marketId: "",
    placeTime: pTime,
    selectionId: null,
    colorName: "",
    stake: "",
    matchId: id,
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
  });

  const { data: betList, refetch } = useGetCasinoMyBetQuery(
    { tableId: id ?? "", isGameCompleted: true, sportId: 5015 },
    { refetchOnMountOrArgChange: true }
  );

  const { odds } = useOdds(tableIdtoUrl[id as keyof typeof tableIdtoUrl]);
  const t1 = odds?.t1?.[0];

  useEffect(() => {
    setBetState((prev) => ({
      ...prev,
      marketId: t1?.mid,
    }));
  }, [t1?.mid]);

  if (odds === null) {
    return;
  }

  const showModal = () => {
    setIsModalOpen(true);
    refetch();
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const gameProps = {
    t1,
    odds,
    setBetState,
    setOpen,
    scrollToBet: betSectionRef,
    setTimer,
    setIsBetModal,
  };

  const betSlip = (
    <CasinoBetModal
      betState={betState}
      setTimer={setTimer}
      timer={timer}
      setBetState={setBetState}
      setIsBetModal={setIsBetModal}
      isBetModal={isBetModal}
      t1={t1}
    />
  );

  return (
    <>
      <div className="center-container">
        <div className="detail-page-container casino-page-container">
          <CasinoHead t1={t1} />

          <ul className="nav nav-tabs d-xl-none menu-tabs">
            <li className="nav-item">
              <button
                type="button"
                className={`nav-link ${mobileTab === "game" ? "active" : ""}`.trim()}
                onClick={() => setMobileTab("game")}>
                Game
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className={`nav-link ${mobileTab === "bets" ? "active" : ""}`.trim()}
                onClick={() => setMobileTab("bets")}>
                My Bet
              </button>
            </li>
            <li className="nav-item menu-tabs-round-id">Round ID: {t1?.mid}</li>
          </ul>

          <div className={mobileTab === "game" ? "w-100" : "d-none d-xl-block w-100"}>
            <VideoSection
              t3={odds && (odds as any)?.t3}
              t1={odds && (odds as any)?.t1?.[0]}
              t2={odds && (odds as any)?.t1}
              time={odds && odds?.time}
            />

            <div className="casino-detail position-relative" ref={betSectionRef}>
              {id === "53" && <Lucky7 {...gameProps} />}
              {id === "56" && <AAA {...gameProps} />}
              {id === "51" && <Teen {...gameProps} />}
              {id === "52" && <DT20 {...gameProps} />}
              {id === "54" && <AndarBhar {...gameProps} />}
              {id === "61" && <TeenOneDay {...gameProps} />}
              {id === "62" && <DT2 {...gameProps} />}
            </div>

            <LastResult matchId={t1?.mid[1]} casinoName={tableIdtoUrl[id]} />

            <div className="text-center mt-2">
              <button type="button" className="btn btn-primary" onClick={showModal}>
                Completed Casino Bets
              </button>
            </div>
          </div>

          <div className={`${mobileTab === "bets" ? "w-100" : "d-none"} d-xl-none`}>
            <MybetCasino />
          </div>
        </div>
      </div>

      <div className="sidebar right-sidebar casino-right-sidebar">
        {isDesktop ? betSlip : null}
        <div className="sidebar-box my-bet-container">
          <div className="sidebar-title">
            <h4>My Bet</h4>
          </div>
          {isDesktop ? <MybetCasino /> : null}
        </div>
      </div>
      {!isDesktop ? betSlip : null}

      <UcModal
        open={isModalOpen}
        title="Completed Casino Bet List"
        onClose={handleCancel}
        size="lg">
        <AllBets betList={betList} />
      </UcModal>
    </>
  );
};

export default CasinoMainPage;
