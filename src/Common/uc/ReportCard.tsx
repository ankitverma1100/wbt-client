import type { ReactNode } from "react";

interface Props {
  title: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** unicric report page shell: card with coloured header. */
const ReportCard = ({ title, actions, children, className = "" }: Props) => (
  <div className="center-container">
    <div className={`card ${className}`.trim()}>
      <div className="card-header d-flex justify-content-between align-items-center">
        <h4 className="card-title">{title}</h4>
        {actions}
      </div>
      <div className="card-body">{children}</div>
    </div>
  </div>
);

export default ReportCard;
