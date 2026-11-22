import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLoginMutation } from "../../store/service/authService";
import { isAntPro } from "../CasinoDetails/Constant";
import ThemedLogo from "../../Common/uc/ThemedLogo";
import "./style.scss";

const Login_New = () => {
  const nav = useNavigate();
  const [trigger, { data: loginData, isLoading }] = useLoginMutation();

  const [formData, setFormData] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({ username: false, password: false });
  const [loginError, setLoginError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: value.trim() === "" }));
    setLoginError("");
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = {
      username: !formData.username.trim(),
      password: !formData.password.trim(),
    };
    setErrors(nextErrors);
    if (nextErrors.username || nextErrors.password) return;

    trigger({
      password: formData.password,
      userId: formData.username,
      url: "antpro.co",
    });
  };

  useEffect(() => {
    if (!loginData) return;
    if (loginData.token) {
      localStorage.setItem("isLogin", "1");
      localStorage.setItem("client-token", loginData.token);
      localStorage.setItem("userId", loginData.userId);
      localStorage.setItem("username", loginData.username);
      nav("/main/rules");
    } else {
      setLoginError(loginData.message || "Login failed. Please try again.");
    }
  }, [loginData]);

  return (
    <div className="wrapper">
      <div className="login-page">
        <div className="login-box">
          <div className="logo-login">
            <ThemedLogo isAntPro={isAntPro} />
          </div>

          <div className="login-form mt-4">
            <h4 className="text-center login-title">
              Login <i className="fas fa-hand-point-down" />
            </h4>

            <form onSubmit={handleLogin}>
              <div className="mb-4 input-group position-relative">
                <input
                  name="username"
                  type="text"
                  className="form-control"
                  placeholder="Username"
                  autoComplete="off"
                  value={formData.username}
                  onChange={handleChange}
                />
                <span className="input-group-text">
                  <i className="fas fa-user" />
                </span>
                {errors.username ? (
                  <p className="error-form">This input is required.</p>
                ) : null}
              </div>

              <div className="mb-4 input-group position-relative">
                <input
                  name="password"
                  type="password"
                  className="form-control"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                />
                <span className="input-group-text">
                  <i className="fas fa-key" />
                </span>
                {errors.password ? (
                  <p className="error-form">This input is required.</p>
                ) : null}
              </div>

              <div className="d-grid">
                <button
                  type="submit"
                  className="btn btn-primary btn-block"
                  disabled={isLoading}>
                  {isLoading ? "Logging in..." : "Login"}
                  <i className="fas fa-sign-in-alt float-end mt-1" />
                </button>
              </div>
              {loginError ? <p className="error-form">{loginError}</p> : null}

              <small className="recaptchaTerms mt-1">
                This site is protected by reCAPTCHA and the Google
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noreferrer">
                  {" "}Privacy Policy
                </a>{" "}
                and
                <a
                  href="https://policies.google.com/terms"
                  target="_blank"
                  rel="noreferrer">
                  {" "}Terms of Service
                </a>{" "}
                apply.
              </small>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login_New;
