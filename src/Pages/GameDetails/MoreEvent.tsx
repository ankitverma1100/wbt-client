import { Link, useParams } from "react-router-dom";
import moment from "moment";
import { useActiveMatchQuery } from "../../store/service/odds/oddsServices";
import "./moreEvent.scss";

/** "Today" / "Tomorrow" / "29 Nov" for the date badge. */
const dayLabel = (date: moment.Moment) => {
  if (date.isSame(moment(), "day")) return "Today";
  if (date.isSame(moment().add(1, "day"), "day")) return "Tomorrow";
  return date.format("D MMM");
};

const EventRow = ({ match }: { match: any }) => {
  const start = moment(match.openDate);
  const live = Boolean(match.inPlay);

  return (
    <Link className={`other-event${live ? " is-live" : ""}`} to={`/main/match-deatils/${match.matchId}`}>
      <span className="other-event__when">
        {live ? (
          <span className="other-event__live">
            <span className="other-event__dot" />
            Live
          </span>
        ) : (
          <span className="other-event__day">{dayLabel(start)}</span>
        )}
        <span className="other-event__time">{start.format("HH:mm")}</span>
      </span>

      <span className="other-event__info">
        <span className="other-event__name">{match.matchName}</span>
        <span className="other-event__meta">
          {match.league ? <span className="other-event__league">{match.league}</span> : null}
          {/* Only markets the event really has */}
          {match.bm ? <span className="other-event__tag">BM</span> : null}
          {match.F ? <span className="other-event__tag">Fancy</span> : null}
        </span>
      </span>

      <i className="fas fa-chevron-right other-event__go" aria-hidden="true" />
    </Link>
  );
};

/** Events other than the open match: live first, then by start time. */
export const useOtherEvents = () => {
  const { data } = useActiveMatchQuery();
  const { id } = useParams<{ id: string }>();

  return (data?.data || [])
    .filter((match: any) => Number(match?.matchId) !== Number(id))
    .sort(
      (a: any, b: any) =>
        Number(Boolean(b.inPlay)) - Number(Boolean(a.inPlay)) ||
        moment(a.openDate).valueOf() - moment(b.openDate).valueOf()
    );
};

/** The event cards. Shared with the classic UI (styles fall back to its colours). */
export const OtherEventsList = ({ matches }: { matches: any[] }) => (
  <div className="other-events">
    {matches.map((match: any) => (
      <EventRow key={match.matchId} match={match} />
    ))}
  </div>
);

/** Other cricket events under the match page markets. */
const MoreEvent = () => {
  const otherMatches = useOtherEvents();
  if (!otherMatches.length) return null;

  return (
    <div className="game-market more-events">
      <div className="market-title">
        <span>Other Events</span>
        <span className="more-events__count">{otherMatches.length}</span>
      </div>
      <OtherEventsList matches={otherMatches} />
    </div>
  );
};

export default MoreEvent;
