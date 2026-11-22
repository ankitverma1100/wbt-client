/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef } from "react";
import { toast } from "react-toastify";
import { useIsDesktop } from "../../Common/uc/useIsDesktop";
import BetSlipView from "../../Common/uc/BetSlipView";

interface PlaceBetData {
  name?: string;
  odds?: number;
  mode?: string;
  stake?: number | string;
  isBack?: boolean;
}

interface Props {
  placeBetData: PlaceBetData;
  setPlaceBetData: React.Dispatch<React.SetStateAction<PlaceBetData>>;
  timer: number;
  setTimer: React.Dispatch<React.SetStateAction<number>>;
  trigger: any;
  isLoading: boolean;
  setisModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isModalOpen: boolean;
  betplaceData: BetPlacedRes | undefined;
}

const BetplaceMobNew = ({
  placeBetData,
  setPlaceBetData,
  timer,
  setTimer,
  trigger,
  isLoading,
  setisModalOpen,
  isModalOpen,
}: Props) => {
  const isDesktop = useIsDesktop();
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
      setPlaceBetData({});
      setisModalOpen(false);
    }
  };

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, [timer]);

  const setStake = (value: number | string) =>
    setPlaceBetData((prev) => ({ ...prev, stake: value }));

  const handleCancel = () => {
    setisModalOpen(false);
    setPlaceBetData((prev) => ({ ...prev, stake: "" }));
  };

  const handleBetPlaced = async () => {
    if (isLoading) return;
    if (!placeBetData?.stake) {
      toast.error("Amount is required.");
      return;
    }
    stopTimer();
    try {
      await trigger(placeBetData);
    } catch {
      toast.error("Bet placing failed, try again!");
      startTimer();
    }
  };

  if (!isModalOpen) return null;

  return (
    <BetSlipView
      isDesktop={isDesktop}
      isBack={!!placeBetData?.isBack}
      timer={timer}
      name={placeBetData?.name}
      rate={placeBetData?.odds}
      mode={placeBetData?.mode}
      stake={placeBetData?.stake}
      isLoading={isLoading}
      onStakeChange={setStake}
      onCancel={handleCancel}
      onSubmit={handleBetPlaced}
    />
  );
};

export default BetplaceMobNew;
