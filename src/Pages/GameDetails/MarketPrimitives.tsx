import { useEffect, useRef, useState } from "react";

/** A real price: not missing, empty or 0 (the feed sends 0 / "" when a runner has none). */
export const hasPrice = (odd: unknown) =>
  odd !== undefined && odd !== null && odd !== "" && Number(odd) !== 0;

/** Odds box in unicric style; flashes when the odd changes. */
export const OddCell = ({
  className,
  odd,
  volume,
  onClick,
}: {
  className: string;
  odd: number | string | undefined;
  volume?: number | string;
  onClick?: () => void;
}) => {
  const previous = useRef(odd);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    if (previous.current !== undefined && String(previous.current) !== String(odd)) {
      setRevision((value) => value + 1);
    }
    previous.current = odd;
  }, [odd]);

  const hasOdd = hasPrice(odd);
  const clickable = hasOdd && typeof onClick === "function";

  return (
    <div
      key={revision}
      className={`${className} ${clickable ? "pointer" : ""} ${
        revision ? "odds-box-updated" : ""
      }`.trim()}
      onClick={clickable ? onClick : undefined}>
      <span className="market-odd">{hasOdd ? odd : "-"}</span>
      {hasOdd && volume !== undefined && volume !== null && volume !== "" ? (
        <span className="market-volume">{volume}</span>
      ) : null}
    </div>
  );
};

/** Position / P&L figure shown under a runner name. */
export const BookValue = ({
  value,
  onClick,
}: {
  value: number | undefined;
  onClick?: () => void;
}) => {
  const numeric = Number(value || 0);
  return (
    <span
      className={`market-book float-end ${
        numeric < 0 ? "text-danger" : "text-success"
      } ${onClick ? "pointer" : "market-book-static"}`.trim()}
      onClick={onClick}>
      {Number.isFinite(numeric) ? numeric.toFixed(0) : "0"}
    </span>
  );
};

/**
 * unicric7 market title bar: name on the left, a bordered − / + button on the
 * right that collapses the market (vendor .market-section-collapsed hides
 * everything but the title).
 */
export const MarketTitle = ({
  title,
  collapsed,
  onToggle,
}: {
  title: string;
  collapsed: boolean;
  onToggle: () => void;
}) => (
  <div className="market-title">
    <span>{title}</span>
    <div className="market-title-actions">
      <button
        type="button"
        className="market-collapse-button"
        aria-expanded={!collapsed}
        aria-label={collapsed ? "Expand market" : "Collapse market"}
        onClick={onToggle}>
        {collapsed ? "+" : "\u2212"}
      </button>
    </div>
  </div>
);
