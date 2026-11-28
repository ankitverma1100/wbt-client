import { OtherEventsList, useOtherEvents } from "../../../Pages/GameDetails/MoreEvent";
import "../../../Pages/GameDetails/moreEvent.scss";

/** Other events under the match page, with the classic UI's dark section heading. */
const MoreEvent = () => {
  const matches = useOtherEvents();
  if (!matches.length) return null;

  return (
    <div className="classic-other-events">
      <div className="fancybetdiv text-center classic-other-events__title">
        <h6 className="mb-0">OTHER EVENTS ({matches.length})</h6>
      </div>
      <OtherEventsList matches={matches} />
    </div>
  );
};

export default MoreEvent;
