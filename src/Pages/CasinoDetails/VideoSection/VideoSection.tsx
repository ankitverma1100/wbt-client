import { Card, Col, Row } from "antd";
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
    "52": "3059",
    "62": "3059",
    "55": "3041",
    "53": "3058",
    "56": "3056",
    "51": "3030",
    "61": "3031",
    "57": "3031",
    "54": "3053",
    "60": "3053",
  };

  return (
    <Card
      bordered={true}
      className="casino-video-card gx-text-white p-0 gx-my-0 ant-space-align-center gx-position-relative">
      <div className="casino-video-frame">
        <iframe
          title=" "
          className="gx-w-100"
          src={`https://casino.loki7exch.com/route/?id=${videoData?.[id as string]}`}
        />
      </div>
      <div className="gx-w-100 gx-p-3 gx-position-absolute gx-top-0 gx-left-0">
        {(id === "53" || id === "56") && <AAACard t1={safeT1} />}
        {id === "51" && <TeenCard t1={safeT1} />}
        {id === "52" && <DT20Card t1={safeT1} />}
        {id === "62" && <DT20Card t1={safeT1} />}
        {id === "54" && <AndarBaharCardOnVideo t3={safeT3} />}
        {id === "61" && <OneDayCard t2={safeT2} />}
      </div>
      <div
        className=" gx-position-absolute"
        style={{ bottom: 16, right: "50%" }}>
        <div className="flip-countdown theme-dark size-small">
          <span className="flip-countdown-piece">
            <span className="flip-countdown-card">
              <span className="flip-countdown-card-sec two flip">
                <span
                  className="card__top"
                  style={{ color: "#000", fontSize: "18px" }}>
                  {t1?.autotime ?? time}
                </span>
              </span>
            </span>
          </span>
        </div>
      </div>
    </Card>
  );
};

export default VideoSection;
