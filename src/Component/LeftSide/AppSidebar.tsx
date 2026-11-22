import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import moment from "moment";
import { useLogOutMutation } from "../../store/service/userServices/userServices";
import { useActiveMatchQuery } from "../../store/service/odds/oddsServices";
import { NAV_ITEMS } from "../Header/navItems";
import "./leftside.scss";

interface Props {
  visible: boolean;
  onClose: () => void;
}

const AppSidebar = ({ visible, onClose }: Props) => {
  const nav = useNavigate();
  const [logOut] = useLogOutMutation();
  const { data: activeMatches } = useActiveMatchQuery();
  const [matchesOpen, setMatchesOpen] = useState(true);

  const handleLogOut = async () => {
    const res: any = await logOut().unwrap();
    if (res) {
      localStorage.clear();
      nav("/login");
      onClose();
    }
  };

  return (
    <div className={`sidebar left-sidebar ${visible ? "visible" : ""}`.trim()}>
      <div>
        <div className="d-xl-none p-2 sidebar-search search-box-container">
          <div className="form-group" />
          <div className="close-sidebar" onClick={onClose}>
            <i className="far fa-times-circle" />
          </div>
        </div>

        <div className="accordion">
          <div className="accordion-item">
            <h2 className="sidebar-title accordion-header">
              <button type="button" className="accordion-button">
                Menu
              </button>
            </h2>
            <div className="accordion-collapse collapse show">
              <div className="menu-box accordion-body">
                <ul className="navbar-nav">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.to} className="nav-item">
                      <NavLink
                        className="nav-link"
                        to={item.to}
                        onClick={onClose}>
                        <i className={`fas ${item.icon} me-2`} />
                        <span>{item.label}</span>
                      </NavLink>
                    </li>
                  ))}
                  <li className="nav-item">
                    <Link className="nav-link" to="/main/pending" onClick={onClose}>
                      <i className="fas fa-hourglass-half me-2" />
                      <span>Pending Bets</span>
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link
                      className="nav-link"
                      to="/main/changepassword"
                      onClick={onClose}>
                      <i className="fas fa-key me-2" />
                      <span>Change Password</span>
                    </Link>
                  </li>
                  <li className="nav-item">
                    <a
                      className="nav-link pointer"
                      onClick={(event) => {
                        event.preventDefault();
                        handleLogOut();
                      }}>
                      <i className="fas fa-sign-out-alt me-2" />
                      <span>Logout</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="accordion">
          <div className="accordion-item">
            <h2 className="sidebar-title accordion-header">
              <button type="button" className="accordion-button">
                All Sports
              </button>
            </h2>
            <div className="accordion-collapse collapse show">
              <div className="menu-box accordion-body">
                <ul className="navbar-nav">
                  <li className="nav-item dropdown">
                    <a
                      className="dropdown-toggle nav-link"
                      onClick={() => setMatchesOpen((prev) => !prev)}>
                      <i
                        className={`far ${
                          matchesOpen ? "fa-minus-square" : "fa-plus-square"
                        } me-1`}
                      />
                      <span>Cricket</span>
                    </a>
                    {matchesOpen ? (
                      <ul className="dropdown-menu show">
                        {(activeMatches?.data || []).map((match: any) => (
                          <li key={match.matchId} className="nav-item">
                            <Link
                              className="dropdown-toggle nav-link"
                              to={`/main/match-deatils/${match.matchId}`}
                              onClick={onClose}
                              title={moment(match.openDate).format(
                                "MMM DD YYYY, hh:mm A"
                              )}>
                              <span>{match.matchName}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      {visible ? (
        <div className="sidebar-backdrop d-xl-none" onClick={onClose} />
      ) : null}
    </div>
  );
};

export default AppSidebar;
