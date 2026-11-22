import { useParams } from "react-router-dom";
import AAACard from "./AAACard";
import TeenCard from "./TeenCard";
import DT20Card from "./DT20Card";
import AndarBaharCardOnVideo from "./AndarBaharCardOnVideo";
import CardComp from "./CardComp";
import OneDayCard from "./OneDayCard";

const VideoSection = ({ t1, t3, t2, time }: any) => {
  const { id } = useParams();

  // Safe fallbacks to avoid "cannot destructure of undefined" in children
  const safeT1 = (t1 ?? {}) as any;
  const safeT2 = (t2 ?? {}) as any;
  const safeT3 = (t3 ?? {}) as any;

  const videoData: Record<string, string> = {
    "52": "3035",
    "55": "3041",
    "53": "3058",
    "56": "3056",
    "51": "3030",
    "61": "3047",
    "60": "3053",
  };

  return (
    <div className="casino-video">
      <div className="video-box-container v-other">
        <div className="casino-video-box">
          <iframe
            title="casino-video"
            src={`https://casino.loki7exch.com/route/?id=${videoData?.[id as string]}`}
          />
        </div>
      </div>
      <div className="casino-video-cards ant-video-cards">
        {(id === "53" || id === "56") && <AAACard t1={safeT1} />}
        {id === "51" && <TeenCard t1={safeT1} />}
        {id === "52" && <DT20Card t1={safeT1} />}
        {id === "62" && <DT20Card t1={safeT1} />}
        {id === "54" && <AndarBaharCardOnVideo t3={safeT3} />}
        {id === "61" && <OneDayCard t2={safeT2} />}
      </div>
      <div className="ant-casino-timer">{t1?.autotime ?? time}</div>
    </div>
  );
};

export default VideoSection;
