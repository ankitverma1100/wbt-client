import { Link } from "react-router-dom";
import { useActiveMatches } from "../../Common/uc/useActiveMatches";

const MAX_EVENTS = 10;

/**
 * Mobile live-event strip (unicric7 "latest-event"): one red button per active match,
 * scrolling sideways. In-play matches blink; winner/tournament markets get a trophy.
 * Styles: .latest-event* in uc/vendor (style.css + responsive.css) and Header/style.scss.
 */
const LatestEvents = () => {
  const { activeMatches } = useActiveMatches();
  const events = activeMatches.slice(0, MAX_EVENTS);

  if (!events.length) return null;

  return (
    <div className="latest-event header-latest-event d-xl-none">
      {events.map((match: any) => {
        const isFixture = / v /i.test(match.matchName || "");
        return (
          <div key={match.matchId} className="latest-event-item">
            <Link
              to={`/main/match-deatils/${match.matchId}`}
              className={match.inPlay ? "blink_me" : undefined}>
              {isFixture ? (
                <i className="d-icon icon-4" aria-hidden="true" />
              ) : (
                <i className="fas fa-trophy latest-event-tournament-icon" aria-hidden="true" />
              )}
              <span>{match.matchName}</span>
            </Link>
          </div>
        );
      })}
    </div>
  );
};

export default LatestEvents;
