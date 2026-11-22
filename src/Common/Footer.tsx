import { Link } from "react-router-dom";

const Footer = () => {
  const brand = window.location.hostname.split(".")[0].toUpperCase();

  return (
    <>
      <section className="footer">
        <div className="footer-top">
          <div className="footer-links">
            <nav className="navbar navbar-expand-sm">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <Link className="nav-link" to="/main/rules">
                    Rules &amp; Regulations
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          <div className="support-detail">
            <h2>24X7 Support</h2>
            <p />
          </div>

          <div className="social-icons-box" />
        </div>
      </section>

      <div className="footer-bottom">
        <div className="secure-logo">
          <div>
            <img src="/assets/external/home/ssl.png" alt="SSL" />
          </div>
          <div className="ml-2">
            <b>100% SAFE</b>
            <div>Protected connection and encrypted data.</div>
          </div>
        </div>

        <div className="d-inline-block">
          <img src="/assets/external/home/18plus.png" alt="18 Plus" />
          <a href="https://www.gamcare.org.uk/" target="_blank" rel="noreferrer">
            <img src="/assets/external/home/gamecare.png" alt="GamCare" />
          </a>
          <a href="https://www.gamblingtherapy.org/" target="_blank" rel="noreferrer">
            <img src="/assets/external/home/gt.png" alt="Gambling Therapy" />
          </a>
        </div>
      </div>

      <div className="footer-text">
        <p />
        <p className="text-center">
          © Copyright {new Date().getFullYear()}. All Rights Reserved.
          {brand ? ` Powered by ${brand}.` : ""}
        </p>
      </div>
    </>
  );
};

export default Footer;
