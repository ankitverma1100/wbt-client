/* eslint-disable @typescript-eslint/no-explicit-any */
import moment from "moment";
import { useEffect, useRef } from "react";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import { useGetCasinoBetPlacedMutation } from "../../store/service/userServices/userServices";
import { useGetIpfyQuery } from "../../store/service/odds/oddsServices";
import { useIsDesktop } from "../../Common/uc/useIsDesktop";
import BetSlipView from "../../Common/uc/BetSlipView";

interface Props {
  betState: BetPlacedProps;
  setBetState: any;
  setIsBetModal: React.Dispatch<React.SetStateAction<boolean>>;
  setTimer: React.Dispatch<React.SetStateAction<number>>;
  timer: number;
  isBetModal: boolean;
  t1: any;
}

const CasinoBetModal = ({
  betState,
  setBetState,
  setIsBetModal,
  setTimer,
  timer,
  isBetModal,
  t1,
}: Props) => {
  const { id } = useParams();
  const isDesktop = useIsDesktop();
  const [trigger, { isLoading }] = useGetCasinoBetPlacedMutation();
  const { data: userIp } = useGetIpfyQuery();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stopTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const startTimer = () => {
    stopTimer();
    if (timer > 0) {
      timerRef.current = setTimeout(() => setTimer((prev) => prev - 1), 1000);
    } else {
      setBetState({});
      setIsBetModal(false);
    }
  };

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, [timer]);

  const handleBetPlaced = async () => {
    if (isLoading) return;
    if (!betState?.stake || Number(betState?.stake) < 100) {
      toast.error("Amount can not be less than casino Min Amount 100 in casino");
      return;
    }
    stopTimer();
    const res = await trigger({
      ...betState,
      userIp: userIp?.ip ?? "",
      placeTime: moment(new Date()).format("YYYY-MM-DD HH:mm:ss.SSS"),
      marketId: t1?.mid,
      matchId: id ?? "",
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
    }).unwrap();
    if (res?.status) {
      toast.success("Bet placed successfully");
      setBetState({});
      setIsBetModal(false);
    } else {
      toast.error(res?.message || "Bet placing failed, try again!");
      startTimer();
    }
  };

  if (!isBetModal) return null;

  return (
    <BetSlipView
      isDesktop={isDesktop}
      isBack={betState?.isBack !== false}
      timer={timer}
      name={betState?.nation}
      rate={betState?.odds}
      stake={betState?.stake}
      isLoading={isLoading}
      onStakeChange={(value) => setBetState((prev: any) => ({ ...prev, stake: value }))}
      onCancel={() => setIsBetModal(false)}
      onSubmit={handleBetPlaced}
    />
  );
};

export default CasinoBetModal;
