import { useEffect, useRef, useState } from "react";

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

  const hasOdd = odd !== undefined && odd !== null && odd !== "" && Number(odd) !== 0;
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
