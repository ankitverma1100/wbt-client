import { useParams } from "react-router-dom";
import { useActiveMatchQuery } from "../../store/service/odds/oddsServices";
import MatchTable from "../../Common/uc/MatchTable";

const MoreEvent = () => {
  const { data } = useActiveMatchQuery();
  const { id } = useParams<{ id: string }>();

  const otherMatches = (data?.data || []).filter(
    (match: any) => Number(match?.matchId) !== Number(id)
  );

  if (!otherMatches.length) return null;

  return (
    <div className="game-market more-events">
      <div className="market-title">
        <span>Other Events</span>
      </div>
      <MatchTable matches={otherMatches} showOdds={false} />
    </div>
  );
};

export default MoreEvent;
