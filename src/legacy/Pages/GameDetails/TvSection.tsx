import { useParams } from "react-router-dom";
import { useGetTvScoreDataQuery } from "../../../store/service/userServices/userServices";

interface Props {
  showFull: boolean;
  showTv: boolean;
}

/**
 * Score card + live TV for a match. Both links come from ant-pro/get-tv-url
 * (data.scoreUrl / data.tvUrl), as set up in c54ef8a. The old
 * api2.dbm9.com/api/tv-stream provider no longer exists.
 */
const TvSection = ({ showFull, showTv }: Props) => {
  const { id } = useParams();
  const { data: tvScoreData } = useGetTvScoreDataQuery({
    matchId: id ?? "",
  });
  const tvUrl: string = tvScoreData?.data?.tvUrl ?? "";

  return (
    <>
      {showTv && (
        <iframe
          width="100%"
          // ref={ref}
          className="tv-iframe"
          title="tv-live-match-container"
          height={"200px"}
          style={{
            marginBottom: "-9px",
          }}
          src={tvUrl}
        />
        // <>
        //   {loadingTv ? (
        //     <p style={{ color: "#fff", textAlign: "center" }}>
        //       Loading stream...
        //     </p>
        //   ) : tvUrl ? (
        //     typeof tvUrl === "string" && tvUrl.includes("<iframe") ? (
        //       // Response is iframe HTML
        //       <div
        //         dangerouslySetInnerHTML={{ __html: tvUrl }}
        //         style={{ width: "100%", height: "100%" }}
        //       />
        //     ) : (
        //       // Response is just a URL
        //       <iframe
        //         src={tvUrl}
        //         title="TV Stream"
        //         style={{
        //           width: "100%",
        //           height: "100%",
        //           border: "none",
        //         }}
        //         allowFullScreen
        //       />
        //     )
        //   ) : (
        //     <p style={{ color: "#fff", textAlign: "center" }}>
        //       No stream available
        //     </p>
        //   )}
        // </>
      )}
      {/* {isAntPro ? (
        <Score showFull={showFull} />
      ) : ( */}
      <iframe
        src={tvScoreData?.data?.scoreUrl}
        id="score_fs"
        className={showFull ? "fs_match_size_full" : "fs_match_size"}
      />
      {/* )} */}
    </>
  );
};

export default TvSection;
