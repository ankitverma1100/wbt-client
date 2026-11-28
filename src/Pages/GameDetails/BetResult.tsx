import { useEffect } from "react";
import "./betResult.scss";

export interface BetResultInfo {
  ok: boolean;
  message: string;
  bet: {
    name?: string;
    mode?: string;
    odds?: number | string;
    priceValue?: number | string;
    stake?: number | string;
    isFancy?: boolean;
    isBack?: boolean;
  };
}

interface Props {
  result: BetResultInfo | null;
  onClose: () => void;
}

const DURATION_MS = { ok: 3000, fail: 5000 };

/**
 * Toast shown after a bet: green "Bet placed" with what was bet, or red
 * "Bet not placed" with the reason. Closes itself; tap ✕ to close sooner.
 */
const BetResult = ({ result, onClose }: Props) => {
  const duration = result?.ok ? DURATION_MS.ok : DURATION_MS.fail;

  useEffect(() => {
    if (!result) return undefined;
    const timer = window.setTimeout(onClose, duration);
    return () => window.clearTimeout(timer);
  }, [result, duration, onClose]);

  if (!result) return null;

  const { ok, message, bet } = result;
  // Session bets: "YES 53 @ 100" (run @ rate; the slip keeps the run in `odds`
  // and the rate in `priceValue`); match / bookmaker bets: "LAGAI @ 51"
  const price = bet.isFancy ? `${bet.odds ?? ""} @ ${bet.priceValue ?? ""}` : `@ ${bet.odds ?? ""}`;
  const hasDetails = Boolean(bet.name);

  return (
    <div className="bet-result-layer">
      <div
        className={`bet-result ${ok ? "is-ok" : "is-fail"}`}
        role={ok ? "status" : "alert"}
        aria-live={ok ? "polite" : "assertive"}>
        <div className="bet-result__icon" aria-hidden="true">
          <i className={`fas ${ok ? "fa-check" : "fa-times"}`} />
        </div>

        <div className="bet-result__body">
          <div className="bet-result__title">{ok ? "Bet placed" : "Bet not placed"}</div>
          {!ok && message ? <div className="bet-result__reason">{message}</div> : null}
          {hasDetails ? (
            <div className="bet-result__details">
              <span className="bet-result__name">{bet.name}</span>
              <span className="bet-result__line">
                {bet.mode ? (
                  <span className={`bet-result__mode ${bet.isBack ? "is-back" : "is-lay"}`}>{bet.mode}</span>
                ) : null}
                <span>{price}</span>
                {bet.stake ? <span className="bet-result__stake">Stake ₹{bet.stake}</span> : null}
              </span>
            </div>
          ) : null}
        </div>

        <button type="button" className="bet-result__close" aria-label="Close" onClick={onClose}>
          <i className="fas fa-times" />
        </button>

        <span className="bet-result__timer" style={{ animationDuration: `${duration}ms` }} />
      </div>
    </div>
  );
};

export default BetResult;
