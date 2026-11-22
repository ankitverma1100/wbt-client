import { useParams } from "react-router-dom";
import { useGetChIdsQuery } from "../../store/service/tvServices";
import { useGetTvScoreDataQuery } from "../../store/service/userServices/userServices";
import { useGetMyIpQuery } from "../../store/service/odds/oddsServices";
import { useEffect, useState } from "react";

interface Props {
  showFull: boolean;
  showTv: boolean;
  onToggleFull: () => void;
  onToggleTv: () => void;
}

const TvSection = ({ showFull, showTv, onToggleFull, onToggleTv }: Props) => {
  const [loadingTv, setLoadingTv] = useState(false);
  const [tvUrl, setTvUrl] = useState<string>("");
  const { id } = useParams();

  const { data: tvScoreData } = useGetTvScoreDataQuery({
    matchId: id ?? "",
  });
  const { data: chids } = useGetChIdsQuery({
    matchId: id ?? "",
  });

  const { data: userIp } = useGetMyIpQuery({});

  const channelId = chids?.data?.channelId;

  const fetchTvStream = async () => {
    if (!channelId) return;
    setLoadingTv(true);

    try {
      const response = await fetch("https://api2.dbm9.com/api/tv-stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channel: channelId,
          ipv4: userIp?.ip ?? "",
        }),
      });

      const result = await response.json();
      console.log("TV Stream API:", result);

      if (result.status === 1 && typeof result.data === "string") {
        const match = result.data.match(/src=['"]([^'"]+)['"]/);
        const srcUrl = match ? match[1] : null;
        setTvUrl(srcUrl ?? "");
      } else {
        console.error("Stream not found");
      }
    } catch (error) {
      console.error("TV Stream Error:", error);
    } finally {
      setLoadingTv(false);
    }
  };

  useEffect(() => {
    if (showTv) fetchTvStream();
  }, [showTv, channelId, userIp]);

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
              {loadingTv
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
