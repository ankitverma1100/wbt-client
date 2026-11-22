import { createPortal } from "react-dom";

export const STAKE_OPTIONS = [
  100, 200, 500, 1000, 3000, 5000, 10000, 20000, 25000, 50000, 100000, 200000,
];

const formatChip = (value: number) =>
  value >= 1000 && value % 1000 === 0 ? `${value / 1000}k` : String(value);

const Loader = () => (
  <div className="bet-slip-loader-overlay">
    <div className="bet-slip-loader" role="status" aria-label="Loading">
      {Array.from({ length: 5 }).map((_, index) => (
        <span
          key={index}
          className={`bet-slip-loader-dot bet-slip-loader-dot-${index + 1}`}
          aria-hidden="true"
        />
      ))}
    </div>
  </div>
);

interface Props {
  /** Desktop renders the right-sidebar box; otherwise a modal portalled to <body>. */
  isDesktop: boolean;
  isBack: boolean;
  timer: number;
  name?: string;
  rate?: number | string | null;
  mode?: string;
  stake?: number | string;
  isLoading: boolean;
  onStakeChange: (value: number | string) => void;
  onCancel: () => void;
  onSubmit: () => void;
}

/** unicric-style bet slip: desktop "Place Bet" sidebar box or mobile bet modal. */
const BetSlipView = ({
  isDesktop,
  isBack,
  timer,
  name,
  rate,
  mode,
  stake,
  isLoading,
  onStakeChange,
  onCancel,
  onSubmit,
}: Props) => {
  const betType = isBack ? "back" : "lay";

  const chips = (
    <div className="place-bet-buttons">
      {STAKE_OPTIONS.map((value) => (
        <button
          key={value}
          type="button"
          className="btn btn-place-bet"
          disabled={isLoading}
          onClick={() => onStakeChange(value)}>
          {formatChip(value)}
        </button>
      ))}
    </div>
  );

  if (isDesktop) {
    return (
      <div className="sidebar-box place-bet-container desktop-place-bet">
        <div className="sidebar-title">
          <h4>Place Bet</h4>
          <span className="bet-timer">{timer}s</span>
        </div>
        <div className={`place-bet-box ${betType}`}>
          {isLoading ? <Loader /> : null}
          <div className="place-bet-box-header">
            <div className="place-bet-for">(Bet for)</div>
            <div className="place-bet-odds">Rate</div>
            <div className="place-bet-stake">Stake</div>
            <div className="place-bet-profit">{mode !== undefined ? "Mode" : ""}</div>
          </div>
          <div className="place-bet-box-body">
            <div className="place-bet-for">
              <span>{name}</span>
            </div>
            <div className="place-bet-odds">
              <input type="text" className="form-control" disabled value={rate ?? ""} />
            </div>
            <div className="place-bet-stake">
              <input
                type="number"
                className="form-control"
                autoFocus
                value={stake ?? ""}
                disabled={isLoading}
                onChange={(event) => onStakeChange(event.target.value)}
              />
            </div>
            <div className="place-bet-profit">{mode}</div>
          </div>
          {chips}
          <div className="place-bet-action-buttons">
            <div>
              <button
                type="button"
                className="btn btn-link text-dark p-0"
                disabled={isLoading}
                onClick={() => onStakeChange("")}>
                clear
              </button>
            </div>
            <div>
              <button
                type="button"
                className="btn btn-danger me-1"
                disabled={isLoading}
                onClick={onCancel}>
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-success"
                disabled={isLoading}
                onClick={onSubmit}>
                {isLoading ? "Submit..." : "Submit"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return createPortal(
    <>
      <div
        className="fade modal show sports-bet-modal"
        role="dialog"
        tabIndex={-1}
        style={{ display: "block" }}>
        <div className="modal-dialog">
          <div className="modal-content sports-bet-modal-content">
            <div className="modal-header">
              <div className="modal-title h4" style={{ fontSize: "16px" }}>
                Place Bet ({timer}s)
              </div>
              <button type="button" className="btn-close" aria-label="Close" onClick={onCancel} />
            </div>
            <div className="modal-body sports-bet-modal-body">
              <div className={`place-bet-modal ${betType}`}>
                {isLoading ? <Loader /> : null}
                <div className="row row5">
                  <div className="col-8">
                    <b>{name}</b>
                  </div>
                  <div className="col-4 text-end">{mode ? <span>Mode: {mode}</span> : null}</div>
                </div>

                <div className="odd-stake-box">
                  <div className="row row5 mt-1">
                    <div className="col-6 text-center">Rate</div>
                    <div className="col-6 text-center">Amount</div>
                  </div>
                  <div className="row row5 mt-1">
                    <div className="col-6">
                      <input type="text" className="stakeinput w-100" disabled value={rate ?? ""} />
                    </div>
                    <div className="col-6">
                      <input
                        type="number"
                        className="stakeinput w-100"
                        autoFocus
                        placeholder="Enter Amount"
                        value={stake ?? ""}
                        disabled={isLoading}
                        onChange={(event) => onStakeChange(event.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-1">{chips}</div>

                <div className="mt-1 place-bet-btn-box">
                  <button
                    type="button"
                    className="btn btn-link"
                    disabled={isLoading}
                    onClick={() => onStakeChange("")}>
                    Clear
                  </button>
                  <button type="button" className="btn btn-danger" disabled={isLoading} onClick={onCancel}>
                    Cancel
                  </button>
                  <button type="button" className="btn btn-success" disabled={isLoading} onClick={onSubmit}>
                    {isLoading ? "Placing..." : "Place Bet"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fade modal-backdrop show" />
    </>,
    document.body
  );
};

export default BetSlipView;
