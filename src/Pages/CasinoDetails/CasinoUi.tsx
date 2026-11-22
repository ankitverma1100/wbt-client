import type { ReactNode } from "react";

const pnlClass = (value: any) => (Number(value) < 0 ? "text-danger" : "text-success");

/** Position (P&L) for a selection, in unicric's casino-nation-book style. */
export const CasinoBook = ({ value }: { value: any }) => (
  <div className={`casino-nation-book ${pnlClass(value)}`}>
    {value !== undefined && value !== null && value !== "" ? value : 0}
  </div>
);

interface OddsBoxProps {
  side?: "back" | "lay";
  locked?: boolean;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
}

/** Clickable odds cell; `locked` shows unicric's padlock overlay and blocks clicks. */
export const CasinoOddsBox = ({
  side = "back",
  locked,
  onClick,
  children,
  className = "",
}: OddsBoxProps) => (
  <div
    className={`casino-odds-box ${side} ${locked ? "suspended-box" : ""} ${className}`.trim()}
    onClick={locked ? undefined : onClick}>
    {children}
  </div>
);

interface ListRow {
  key: string | number;
  name: ReactNode;
  pnl?: any;
  boxes: ReactNode[];
}

/** Simple runner list: name + book on the left, one odds column per header label. */
export const CasinoList = ({
  headers,
  rows,
  className = "",
}: {
  headers: { label: string; side: "back" | "lay" }[];
  rows: ListRow[];
  className?: string;
}) => (
  <div className={`casino-table ant-casino-list cols-${headers.length} ${className}`.trim()}>
    <div className="casino-table-full-box">
      <div className="casino-table-header">
        <div className="casino-nation-detail" />
        {headers.map((header) => (
          <div key={header.label} className={`casino-odds-box ${header.side}`}>
            {header.label}
          </div>
        ))}
      </div>
      {rows.map((row) => (
        <div key={row.key} className="casino-table-row">
          <div className="casino-nation-detail">
            <div className="casino-nation-name">{row.name}</div>
            <CasinoBook value={row.pnl} />
          </div>
          {row.boxes}
        </div>
      ))}
    </div>
  </div>
);

/** Odds-over-button tile used for Dragon/Tie/Tiger, Lucky 7 etc. */
export const CasinoTile = ({
  rate,
  label,
  pnl,
  locked,
  onClick,
  side = "back",
}: {
  rate?: ReactNode;
  label: ReactNode;
  pnl?: any;
  locked?: boolean;
  onClick?: () => void;
  side?: "back" | "lay";
}) => (
  <div className="ant-casino-tile">
    {rate !== undefined ? <div className="ant-casino-tile-rate">{rate}</div> : null}
    <CasinoOddsBox side={side} locked={locked} onClick={onClick}>
      <span className="casino-odds">{label}</span>
    </CasinoOddsBox>
    <CasinoBook value={pnl} />
  </div>
);

export interface GameProps {
  t1: any;
  odds: any;
  setBetState: any;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  scrollToBet: React.RefObject<HTMLDivElement | null>;
  setTimer: React.Dispatch<React.SetStateAction<number>>;
  setIsBetModal: React.Dispatch<React.SetStateAction<boolean>>;
}
