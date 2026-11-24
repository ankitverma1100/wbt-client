import { useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";

const STORAGE_KEY = "aura-notice-accepted";

const hasAccepted = () => {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
};

/**
 * "1 Point = ₹10" notice shown before Aura Casino opens.
 * Accepting is remembered for the browser session; closing goes back to Home.
 */
const AuraNoticeGate = ({ children }: { children: ReactNode }) => {
  const nav = useNavigate();
  const [accepted, setAccepted] = useState(hasAccepted);

  if (accepted) return <>{children}</>;

  const agree = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* storage blocked: accept for this mount only */
    }
    setAccepted(true);
  };

  return (
    <div className="aura-notice-backdrop" role="dialog" aria-modal="true" aria-labelledby="aura-notice-title">
      <div className="aura-notice">
        <button
          type="button"
          className="aura-notice-close"
          aria-label="Close"
          onClick={() => nav("/main/dashboard")}>
          <i className="fas fa-times" />
        </button>

        <div className="aura-notice-hero" aria-hidden="true">
          <span className="aura-notice-card aura-notice-card--1">A♠</span>
          <span className="aura-notice-card aura-notice-card--2">A♥</span>
          <span className="aura-notice-wheel">
            <i className="fas fa-dharmachakra" />
          </span>
          <span className="aura-notice-chips">
            <i className="fas fa-coins" />
          </span>
        </div>

        <div className="aura-notice-body">
          <h3 id="aura-notice-title" className="aura-notice-title">PLEASE NOTE</h3>
          <div className="aura-notice-rate">(1 Point = ₹10)</div>
          <p className="aura-notice-welcome">Welcome to your new casino lobby</p>
          <p className="aura-notice-text">
            Checkout the exciting Live Casino tables, Slots and much more, upto 200+ game and
            counting...
          </p>
        </div>

        <button type="button" className="aura-notice-agree" onClick={agree} autoFocus>
          OK, I AGREE!
        </button>
      </div>
    </div>
  );
};

export default AuraNoticeGate;
