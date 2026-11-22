import MatchTable from "../../Common/uc/MatchTable";
import { useActiveMatches } from "../../Common/uc/useActiveMatches";

const Inplay = () => {
  const { activeMatches, isLoading } = useActiveMatches();

  return (
    <div className="center-container">
      <ul className="nav nav-pills sports-tab" role="tablist">
        <li className="nav-item" role="presentation">
          <button type="button" role="tab" aria-selected className="nav-link active">
            <div className="d-xl-none">
              <i className="fas fa-baseball-ball" />
            </div>
            <span>Cricket</span>
          </button>
        </li>
      </ul>
      <div className="tab-content mt-1">
        <div className="tab-pane active">
          <MatchTable matches={activeMatches} loading={isLoading} />
        </div>
      </div>
    </div>
  );
};

export default Inplay;
