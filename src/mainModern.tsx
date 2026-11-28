import { createRoot } from "react-dom/client";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "./uc/vendor/style.css";
import "./uc/vendor/flipclock.css";
import "./uc/vendor/responsive.css";
import "./uc/vendor/custom.css";
import "./uc/vendor/theme.css";
import "./uc/global.css";
import "./uc/login.css";
import App from "./App.tsx";
import { applyThemePreset, getBootThemePreset } from "./uc/theme";
import { themeName } from "./Pages/CasinoDetails/Constant";

// Player's pick from the Theme page (cookie) wins over the site default.
applyThemePreset(getBootThemePreset(themeName));
import { Provider } from "react-redux";
import { store } from "./store/store.ts";
import { Slide, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import "./uc/ant-overrides.scss";

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <App />
    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="colored"
      transition={Slide}
    />
  </Provider>
);
