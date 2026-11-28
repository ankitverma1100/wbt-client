import { useEffect, useState } from "react";
import moment from "moment";
import {
  useGetUserBalanceQuery,
  useUpdateRateMutation,
  useUserProfileMutation,
} from "../../store/service/userServices/userServices";
import ReportCard from "../../Common/uc/ReportCard";

const InfoTable = ({ title, rows }: { title: string; rows: [string, React.ReactNode][] }) => (
  <div className="mb-3 report-section">
    <div className="matched-bet-title">{title}</div>
    <table className="table table-bordered table-striped mb-0 profile-info-table">
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label}>
            <th>{label}</th>
            <td>{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Profile = () => {
  const [rateValue, setRateValue] = useState(0);
  const [trigger, { data: userData }] = useUserProfileMutation();
  const [updateRate, { data: updateRateInfo, isLoading: isUpdating }] =
    useUpdateRateMutation();
  const { data: userBalance } = useGetUserBalanceQuery(undefined, {
    pollingInterval: 5000,
    refetchOnMountOrArgChange: true,
  });

  useEffect(() => {
    trigger();
  }, []);

  useEffect(() => {
    if (userData && userData?.data?.rateDifference) {
      setRateValue(userData?.data?.rateDifference);
    }
  }, [userData]);

  useEffect(() => {
    if (updateRateInfo?.status) trigger();
  }, [updateRateInfo]);

  const profile = userData?.data;

  return (
    <ReportCard title="Profile" mainMenu>
      <div className="mb-3 report-section">
        <div className="matched-bet-title">Rate Information</div>
        <div className="d-flex align-items-center gap-2 flex-wrap p-2 border border-top-0">
          <label className="form-label mb-0 fw-bold" htmlFor="rate-difference">
            Rate Difference:
          </label>
          <select
            id="rate-difference"
            className="form-select w-auto rate-select"
            value={rateValue.toString()}
            onChange={(e) => setRateValue(parseInt(e.target.value))}>
            {[0, 1, 2, 3, 4, 5].map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="btn btn-primary"
            disabled={isUpdating}
            onClick={() => updateRate({ rateDifference: rateValue })}>
            Update
          </button>
        </div>
      </div>

      <InfoTable
        title="Personal Information"
        rows={[
          ["Client Code", profile?.userId],
          ["Client Name", profile?.username],
          ["Chips", userBalance?.data?.balance?.toFixed(2)],
          ["Contact No", profile?.contact || 0],
          ["Date Of Joining", moment(profile?.dateOfJoining).format("DD-MM-YYYY")],
          ["Address", profile?.address],
        ]}
      />

      <InfoTable title="Company Information" rows={[["Help Line No", profile?.helpline || 0]]} />
    </ReportCard>
  );
};

export default Profile;
