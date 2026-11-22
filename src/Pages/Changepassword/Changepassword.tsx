import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUserCahngePasswordMutation } from "../../store/service/userServices/userServices";
import ReportCard from "../../Common/uc/ReportCard";

const Changepassword = () => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const nav = useNavigate();
  const [passwordChange, { data: passData, error, isLoading }] =
    useUserCahngePasswordMutation();

  const handleUpdatePassword = (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage("");
    if (!currentPassword || !newPassword || !confirmPassword) {
      setErrorMessage("Please fill all fields.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMessage("New Password and Confirm Password do not match.");
      return;
    }
    passwordChange({ currentPassword, newPassword });
  };

  useEffect(() => {
    if (passData) {
      if (passData?.status) {
        localStorage.clear();
        nav("/login");
      } else {
        setErrorMessage(passData?.message || "Password change failed.");
      }
    }
    if (error) setErrorMessage("An error occurred during password change.");
  }, [passData, error, nav]);

  return (
    <ReportCard title="Change Password">
      <form className="row row5 change-password-form" onSubmit={handleUpdatePassword}>
        <div className="col-md-6 change-password-field">
          <label className="form-label">Current Password:</label>
          <input
            name="oldpassword"
            type="password"
            className="form-control"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
        </div>
        <div className="col-md-6 change-password-field">
          <label className="form-label">New Password:</label>
          <input
            name="newpassword"
            type="password"
            className="form-control"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>
        <div className="col-md-6 change-password-field">
          <label className="form-label">Confirm Password:</label>
          <input
            name="conpassword"
            type="password"
            className="form-control"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>
        <div className="col-12">
          <button type="submit" className="btn btn-primary w-100" disabled={isLoading}>
            {isLoading ? "Updating..." : "Done"}
          </button>
        </div>
      </form>
      {errorMessage ? <div className="mt-2 text-danger">{errorMessage}</div> : null}
    </ReportCard>
  );
};

export default Changepassword;
