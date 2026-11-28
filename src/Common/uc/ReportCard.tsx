import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface Props {
  title: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Big "MAIN MENU" pill at the top of the page, as in the classic (Antpro) UI. */
  mainMenu?: boolean;
}

/** unicric report page shell: card with coloured header. */
const ReportCard = ({ title, actions, children, className = "", mainMenu = false }: Props) => (
  <div className="center-container">
    <div className={`card ${className}`.trim()}>
      <div className="card-header d-flex justify-content-between align-items-center">
        <h4 className="card-title">{title}</h4>
        {actions}
      </div>
      <div className="card-body">
        {mainMenu ? (
          <div className="main-menu-pill-wrap">
            <Link to="/main/dashboard" className="main-menu-pill">
              Main Menu
            </Link>
          </div>
        ) : null}
        {children}
      </div>
    </div>
  </div>
);

export default ReportCard;
