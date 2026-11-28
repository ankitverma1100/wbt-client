import { useParams } from "react-router-dom";
import { useGetTvScoreDataQuery } from "../../store/service/userServices/userServices";

interface Props {
  showFull: boolean;
  showTv: boolean;
  onToggleFull: () => void;
  onToggleTv: () => void;
}

/**
 * Score card + live TV for a match. Both links come from ant-pro/get-tv-url
 * (data.scoreUrl / data.tvUrl), as set up in c54ef8a. The old
 * api2.dbm9.com/api/tv-stream provider no longer exists.
 */
const TvSection = ({ showFull, showTv, onToggleFull, onToggleTv }: Props) => {
  const { id } = useParams();
  const { data: tvScoreData, isLoading } = useGetTvScoreDataQuery({
    matchId: id ?? "",
  });
  const tvUrl: string = tvScoreData?.data?.tvUrl ?? "";

  return (
    <>
      <div className="detail-media-toolbar">
        <button
          type="button"
          className={`detail-media-toggle ${showFull ? "active" : ""}`.trim()}
          onClick={onToggleFull}>
          FS
        </button>
        <button
          type="button"
          className={`detail-media-toggle ${showTv ? "active" : ""}`.trim()}
          onClick={onToggleTv}
          title="Toggle TV">
          <i className="fas fa-desktop" />
        </button>
      </div>

      {showTv ? (
        <div className="tv-score-container popout-video">
          <div className="close-video" onClick={onToggleTv} />
          {tvUrl ? (
            <iframe
              title="tv-live-match-container"
              className="tv-iframe"
              src={tvUrl}
              allow="autoplay; fullscreen"
            />
          ) : (
            <div className="tv-iframe-placeholder">
              {isLoading
                ? "Loading live TV..."
                : "Live TV is not available for this match right now."}
            </div>
          )}
        </div>
      ) : null}

      <div className="score-frame-container">
        <iframe
          title="score"
          src={tvScoreData?.data?.scoreUrl}
          id="score_fs"
          className={showFull ? "fs_match_size_full" : "fs_match_size"}
        />
      </div>
    </>
  );
};

export default TvSection;
