import { useParams } from "react-router-dom";
import { titleById } from "../Constant";

interface CasinoHeadProps {
  t1?: any;
}

const CasinoHead = ({ t1 }: CasinoHeadProps) => {
  const { id } = useParams();
  return (
    <div className="game-header">
      <span>{titleById[id as keyof typeof titleById]}</span>
      <span className="float-right">Round ID: {t1?.mid}</span>
    </div>
  );
};

export default CasinoHead;
