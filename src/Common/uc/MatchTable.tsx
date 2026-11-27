import { Link } from "react-router-dom";
import moment from "moment";
import { useOddsDataQuery } from "../../store/service/odds/oddsServices";

interface Props {
  matches: any[];
  loading?: boolean;
  emptyMessage?: string;
  /** Show 1 / X / 2 back-lay columns (polls odds for every row). */
  showOdds?: boolean;
}

/** Odds polling interval for each row in the event list. */
const ODDS_POLL_MS = 5000;

type Price = number | undefined;
interface RowOdds {
  team1: [Price, Price];
  draw: [Price, Price];
  team2: [Price, Price];
}

const EMPTY_ODDS: RowOdds = {
  team1: [undefined, undefined],
  draw: [undefined, undefined],
  team2: [undefined, undefined],
};

const isDraw = (runner: any) => /draw/i.test(runner?.name ?? "");
const bestBack = (runner: any): Price => runner?.ex?.availableToBack?.[0]?.price;
const bestLay = (runner: any): Price => runner?.ex?.availableToLay?.[0]?.price;

/**
 * Best back/lay for team 1, draw and team 2 from the Match Odds market.
 * Missing prices stay undefined and render as placeholders.
 */
const toRowOdds = (odds: Odd[] | undefined): RowOdds => {
  const market =
    odds?.find((m) => /match odds/i.test(m?.Name ?? "")) ?? odds?.[0];
  const runners = market?.runners ?? [];
  if (!runners.length) return EMPTY_ODDS;

  const teams = runners.filter((r) => !isDraw(r));
  const draw = runners.find(isDraw);
  return {
    team1: [bestBack(teams[0]), bestLay(teams[0])],
    draw: [bestBack(draw), bestLay(draw)],
    team2: [bestBack(teams[1]), bestLay(teams[1])],
  };
};

const OddCell = ({ prices }: { prices: [Price, Price] }) => (
  <div className="bet-nation-odd" role="cell">
    <div className="back odd-box">
      <span className="bet-odd">
        <b>{prices[0] ? prices[0] : "-"}</b>
      </span>
    </div>
    <div className="lay odd-box">
      <span className="bet-odd">
        <b>{prices[1] ? prices[1] : "-"}</b>
      </span>
    </div>
  </div>
);

const MatchRow = ({ match, showOdds }: { match: any; showOdds: boolean }) => {
  const { data } = useOddsDataQuery(String(match.matchId), {
    pollingInterval: ODDS_POLL_MS,
    skip: !showOdds,
  });
  const odds = toRowOdds(data?.Odds);

  return (
    <div className="bet-table-row" role="row">
      <div className="bet-nation-name" role="cell">
        <Link
          className="bet-nation-game-name"
          to={`/main/match-deatils/${match.matchId}`}>
          <span>{match.matchName}</span>
          <span className="d-none d-md-inline-block">&nbsp;/&nbsp;</span>
          <span className="match-date">
            {moment(match.openDate).format("DD/MM/YYYY HH:mm:ss")}
          </span>
        </Link>
        <div className="game-icons">
          <div className="game-icon">
            {match.inPlay ? <span className="active" /> : null}
          </div>
          <div className="game-icon">
            <i className="fas fa-tv icon-tv" />
          </div>
          <div className="game-icon">
            <img src="/static/front/img/ic_fancy.png" alt="fancy" />
          </div>
          <div className="game-icon">
            <img src="/static/front/img/ic_bm.png" alt="bm" />
          </div>
        </div>
      </div>
      {showOdds ? (
        <>
          {/* Mobile column labels (unicric7 markup); desktop uses the table header */}
          {["1", "X", "2"].map((label) => (
            <div key={label} className="bet-nation-odd d-xl-none" aria-hidden="true">
              <b>{label}</b>
            </div>
          ))}
          <OddCell prices={odds.team1} />
          <OddCell prices={odds.draw} />
          <OddCell prices={odds.team2} />
        </>
      ) : null}
    </div>
  );
};

const MatchTable = ({
  matches,
  loading = false,
  emptyMessage = "No real-time records found",
  showOdds = true,
}: Props) => (
  <div
    className={`bet-table match-list-table${showOdds ? "" : " no-odds"}`}
    role="table"
    aria-busy={loading}>
    <div className="bet-table-header" role="row">
      <div className="bet-nation-name" role="columnheader">
        <b>Game</b>
      </div>
      {showOdds
        ? ["1", "X", "2"].map((label) => (
            <div key={label} className="bet-nation-odd" role="columnheader">
              <b>{label}</b>
            </div>
          ))
        : null}
    </div>

    <div className="bet-table-body">
      {loading ? (
        Array.from({ length: 5 }, (_, index) => (
          <div
            key={index}
            className="bet-table-row bet-table-row-skeleton"
            aria-hidden="true">
            <div className="bet-nation-name">
              <span className="skeleton-line" />
            </div>
            {(showOdds ? [0, 1, 2] : []).map((col) => (
              <div key={col} className="bet-nation-odd">
                <span className="skeleton-line skeleton-line-odd" />
              </div>
            ))}
          </div>
        ))
      ) : matches.length ? (
        matches.map((match) => (
          <MatchRow key={match.matchId} match={match} showOdds={showOdds} />
        ))
      ) : (
        <div className="text-center py-2">{emptyMessage}</div>
      )}
    </div>
  </div>
);

export default MatchTable;
