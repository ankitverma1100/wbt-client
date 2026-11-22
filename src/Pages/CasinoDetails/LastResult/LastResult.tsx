import { useParams } from "react-router-dom";
import { useCasinoResultQuery } from "../../../store/service/casino/casinoServices";
import { LetterAndColorById, titleById } from "../Constant";
import { useState } from "react";
import ResultModalContainer from "./ResultModalContainer";
import UcModal from "../../../Common/UcModal";

interface Props {
  matchId: any;
  casinoName: any;
}

const LastResult = ({ matchId, casinoName }: Props) => {
  const [first, setFirst] = useState("");
  const [openMod, setOpenMod] = useState(false);
  const { id } = useParams();
  const { data: resultList } = useCasinoResultQuery(casinoName, {
    refetchOnMountOrArgChange: true,
    pollingInterval: 5000,
  });

  const handleClick = (val: string) => {
    setFirst(val);
    if (val) {
      setOpenMod(true);
    }
  };
  const supported = ["51", "61", "53", "56", "52", "62", "54"].includes(id ?? "");
  const labels = LetterAndColorById[id as string] || {};

  return (
    <>
      <div className="casino-last-result-title">
        <span>Last Result</span>
        <span className="pointer">View All</span>
      </div>
      <div className="casino-last-results">
        {supported &&
          resultList?.map((item: any, index: number) => (
            <span
              key={`${item.mid}-${index}`}
              className="result"
              style={{ backgroundColor: labels?.[item.result]?.color }}
              onClick={() => handleClick(item.mid)}>
              {labels?.[item.result]?.label}
            </span>
          ))}
      </div>

      <UcModal
        open={openMod}
        title={`${titleById[id as keyof typeof titleById] ?? ""} Result`}
        onClose={() => setOpenMod(false)}
        size="lg"
        className="casino-result-modal">
        <ResultModalContainer setOpen={setOpenMod} open={openMod} tableId={id} mid={first} />
      </UcModal>
    </>
  );
};

export default LastResult;
