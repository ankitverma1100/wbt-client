import "./noticeSheet.scss";
// SVG icons (not Font Awesome CSS) so the sheet also renders in the classic UI
import { FaLock, FaShieldAlt, FaTimes } from "react-icons/fa";
interface Props {
  handleClose: () => void;
}

/**
 * Post-login anti-phishing notice. Bottom sheet on phones, centred card on desktop
 * (styles: .notice-sheet in uc/ant-overrides.scss).
 */
const Welcome = ({ handleClose }: Props) => {
  const host = window.location.hostname;
  const brand = host?.toUpperCase();
  const name = host?.split(".")?.[0];

  return (
    <>
      <div
        className="modal show notice-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="notice-sheet-title"
        tabIndex={-1}
        style={{ display: "flex" }}
        onClick={(event) => {
          if (event.target === event.currentTarget) handleClose();
        }}>
        <div className="notice-sheet-panel">
          <span className="notice-sheet-handle" aria-hidden="true" />
          <button
            type="button"
            className="notice-sheet-close"
            aria-label="Close"
            onClick={handleClose}>
            <FaTimes aria-hidden="true" />
          </button>

          <div className="notice-sheet-hero">
            <span className="notice-sheet-icon" aria-hidden="true">
              <FaShieldAlt />
            </span>
            <h2 id="notice-sheet-title">
              Welcome to <span className="text-capitalize">{name}</span>
            </h2>
            <p>Please check the site name before you log in.</p>
            <span className="notice-sheet-badge">
              <FaLock aria-hidden="true" />
              Official site: {brand}
            </span>
          </div>

          <div className="notice-sheet-body">
            <section className="notice-sheet-note" lang="hi">
              <span className="notice-sheet-lang">हिंदी</span>
              <h3>प्रिय ग्राहक,</h3>
              <p>
                आपसे अनुरोध है हमारी कोई डुप्लीकेट साइट नही है हमारी आधिकारिक साइट
                '{brand}' से लॉगिन करें। लॉगइन करने से पहले साइट का नाम जरूर देख
                लें। आपके समर्थन के लिए धन्यवाद। टीम {brand}
              </p>
            </section>
            <section className="notice-sheet-note" lang="en">
              <span className="notice-sheet-lang">English</span>
              <h3>Dear Client,</h3>
              <p>
                We don't have any duplicate site. You are requested to login with
                our official site {brand} only. Please check the site name before
                you login. Thanks for your support. Team {brand}
              </p>
            </section>
          </div>

          <div className="notice-sheet-footer">
            <button type="button" className="notice-sheet-cta" onClick={handleClose}>
              I Understand
            </button>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show notice-sheet-backdrop" />
    </>
  );
};

export default Welcome;
