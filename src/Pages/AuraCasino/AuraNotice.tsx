import "../../Common/noticeSheet.scss";
import { useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
// SVG icons (not Font Awesome CSS) so the sheet also renders in the classic UI
import { FaCoins, FaDharmachakra, FaTimes } from "react-icons/fa";
import { AURA_POINT_MULTIPLIER } from "./auraCasinoData";

const x = AURA_POINT_MULTIPLIER;
const SAMPLE_BET = 100;
const SAMPLE_VALUE = SAMPLE_BET * x;

/**
 * "Do you agree?" points notice shown every time an Aura game is opened
 * (1 point = ₹AURA_POINT_MULTIPLIER). Yes opens the game; No / close returns to the previous page.
 * Styles: .notice-sheet in uc/ant-overrides.scss (shared with Common/Welcome.tsx).
 */
const AuraNoticeGate = ({ children }: { children: ReactNode }) => {
  const nav = useNavigate();
  const [accepted, setAccepted] = useState(false);

  if (accepted) return <>{children}</>;

  const agree = () => setAccepted(true);
  // React Router keeps the history index in state.idx; 0 means the game URL was opened directly.
  const decline = () => {
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    if (idx > 0) nav(-1);
    else nav("/main/dashboard", { replace: true });
  };

  return (
    <>
      <div
        className="modal show notice-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="aura-notice-title"
        tabIndex={-1}
        style={{ display: "flex" }}>
        <div className="notice-sheet-panel">
          <span className="notice-sheet-handle" aria-hidden="true" />
          <button type="button" className="notice-sheet-close" aria-label="Close" onClick={decline}>
            <FaTimes aria-hidden="true" />
          </button>

          <div className="notice-sheet-hero">
            <span className="notice-sheet-icon" aria-hidden="true">
              <FaDharmachakra />
            </span>
            <h2 id="aura-notice-title">
              Do you agree? <span lang="hi">(क्या आप सहमत हैं?)</span>
            </h2>
            <p>Please read carefully before playing.</p>
            <span className="notice-sheet-badge notice-sheet-badge--warn">
              <FaCoins aria-hidden="true" />1 Point = ₹{x} &middot; ₹{SAMPLE_BET} bet = ₹
              {SAMPLE_VALUE}
            </span>
          </div>

          <div className="notice-sheet-body">
            <section className="notice-sheet-note" lang="en">
              <span className="notice-sheet-lang">English</span>
              <ul>
                <li>Your bet at International Casino is worth 1x{x} points.</li>
                <li>
                  In simple terms, a bet of ₹{SAMPLE_BET} will be considered ₹{SAMPLE_VALUE}.
                </li>
                <li>Please read carefully and proceed thoughtfully. If you agree, proceed.</li>
                <li>Any further disputes will not be accepted.</li>
              </ul>
            </section>
            <section className="notice-sheet-note" lang="hi">
              <span className="notice-sheet-lang">हिंदी</span>
              <ul>
                <li>इंटरनेशनल कसीनो में आपकी की हुई bet 1x{x} point की है।</li>
                <li>
                  आसान भाषा में समझे तो अगर आप ₹{SAMPLE_BET} की Bet करते हैं तो ₹{SAMPLE_VALUE}{" "}
                  की मानी जाएगी।
                </li>
                <li>कृपया अच्छे से पढ़ कर सोच समझकर आगे बढ़े। अगर आप सहमत हैं तो आगे बढ़े।</li>
                <li>आगे किसी तरह की वाद विवाद की स्थिति मान्य नहीं होगी।</li>
              </ul>
            </section>
          </div>

          <div className="notice-sheet-footer notice-sheet-actions">
            <button
              type="button"
              className="notice-sheet-cta notice-sheet-cta--secondary"
              onClick={decline}>
              No
            </button>
            <button type="button" className="notice-sheet-cta" onClick={agree} autoFocus>
              Yes, I Agree
            </button>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show" />
    </>
  );
};

export default AuraNoticeGate;
