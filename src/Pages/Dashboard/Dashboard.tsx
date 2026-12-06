// import Marquee from "react-fast-marquee";
import { Link } from "react-router-dom";
import "./style.scss"

const MENU_ITEMS = [
  {
    to: "/main/matches",
    sprite: 0,
    label: "In Play",
  },
  {
    to: "/main/casino",
    sprite: 1,
    label: "Casino",
  },
  {
    to: "/main/aura-casino/lottery/aviator",
    img: "/assets/casino/aviator-ai.png",
    label: "Aviator",
  },
  {
    to: "/main/matka",
    sprite: 2,
    label: "Matka",
  },
  {
    to: "/main/statement",
    sprite: 3,
    label: "Statement",
  },
  {
    to: "/main/ledger",
    sprite: 4,
    label: "Ledger",
  },
  {
    to: "/main/profile",
    sprite: 5,
    label: "Profile",
  },
  {
    to: "/main/rules",
    sprite: 6,
    label: "Rules",
  },
  {
    to: "/main/changepassword",
    sprite: 7,
    label: "Password",
  },
];

const MenuCard = ({ to, img, sprite, label }: (typeof MENU_ITEMS)[number]) => (
  <div className="col-6">
    <Link to={to}>
      <div className="menu-img-wrap">
        {sprite === undefined ? <img src={img} alt={label} loading="lazy" /> : <span aria-hidden="true" className={`menu-sprite menu-sprite--${sprite}`} />}
      </div>
      <span>{label}</span>
    </Link>
  </div>
);

const Dashboard = () => {
  return (
    <>
      <div className="">
        {/* <div className="">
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
        </div> */}
        <div className="main-menu-wrapper">
          <div className="container">
            <div className="row">
              {MENU_ITEMS.map((item) => (
                <MenuCard key={item.to} {...item} />
              ))}
              {/* <div className="col-6">
              <Link to="/main/freegames">
<div className="menu-img-wrap">
                <img src="/img/menu-img/inplay.png" /> Free Games</div>
              </Link>
            </div>
           
           
            <div className="col-6">
              <Link to="/main/casino">
<div className="menu-img-wrap">
                <img src="/img/menu-img/inplay.png" /> Games{" "}</div>
              </Link>
            </div> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
