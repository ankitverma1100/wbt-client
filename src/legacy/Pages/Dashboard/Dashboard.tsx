import Marquee from "react-fast-marquee";
import { Link } from "react-router-dom";
import { FaPalette, FaPlane } from "react-icons/fa";
import { useGetMessageQuery } from "../../../store/service/userServices/userServices";
import { getPanelName } from "../../../Common/panelName";
import { AURA_CRASH_GAME, auraGameHref } from "../../../Pages/AuraCasino/auraCasinoData";
import "./style.scss";

const Dashboard = () => {
  const { data } = useGetMessageQuery({ panelName: getPanelName() }, {});

  // console.log(data, "datadatadata")
  return (
    <>
      <div className="page-body">
        <div className="">
          <Marquee
            style={{
              background: "black",
              color: "white",
              textTransform: "uppercase",
              padding: "0",
              fontSize: "14px",
              font: "inherit",
            }}>
            {data?.data}
          </Marquee>
        </div>
        <div className="container">
          {/* justify-content-center: an odd last item sits centred on its row */}
          <div className="row padding_space justify-content-center">
            <div className="col-md-6 col-6 text-center menu-list-item">
              <Link to="/main/matches">
                <img src="/img/1.png" /> In Play{" "}
              </Link>
            </div>
            <div className="col-md-6 col-6 text-center menu-list-item">
              <Link to="/main/profile">
                <img src="/img/2.png" /> Profile{" "}
              </Link>
            </div>
            <div className="col-md-6 col-6 text-center menu-list-item">
              <Link to="/main/statement">
                <img src="/img/3.png" /> Statement{" "}
              </Link>
            </div>
            <div className="col-md-6 col-6 text-center menu-list-item">
              <Link to="/main/changepassword">
                <img src="/img/4.png" /> Change Password
              </Link>
            </div>
            <div className="col-md-6 col-6 text-center menu-list-item">
              <Link to="/main/freegames">
                <img src="/img/5.png" /> Free Games
              </Link>
            </div>
            <div className="col-md-6 col-6 text-center menu-list-item">
              <Link to="/main/rules">
                <img src="/img/6.png" /> Rules
              </Link>
            </div>
            <div className="col-md-6 col-6 text-center menu-list-item">
              <Link to="/main/ledger">
                <img src="/img/7.png" />
                My Ledger
              </Link>
            </div>
            <div className="col-md-6 col-6 text-center menu-list-item">
              <Link to="/main/casino">
                <img src="/img/8.png" /> Games{" "}
              </Link>
            </div>
            <div className="col-md-6 col-6 text-center menu-list-item">
              {/* Aura crash game, opened straight away (points notice first) */}
              <Link to={auraGameHref(AURA_CRASH_GAME)}>
                <span className="menu-icon-badge menu-icon-badge--aviator">
                  <FaPlane />
                </span>{" "}
                Aviator
              </Link>
            </div>
            <div className="col-md-6 col-6 text-center menu-list-item">
              <Link to="/main/theme">
                <span className="menu-icon-badge menu-icon-badge--theme">
                  <FaPalette />
                </span>{" "}
                Change Theme
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
