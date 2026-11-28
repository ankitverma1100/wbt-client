import { RouterProvider } from "react-router-dom";
import { router } from "./Router";
import { useEffect } from "react";
import { themeName } from "./Pages/CasinoDetails/Constant";
import { applyThemePreset, getBootThemePreset } from "./uc/theme";

function App() {
  useEffect(() => {
    applyThemePreset(getBootThemePreset(themeName));
    // if (isAntPro) {
    //   document.title = `ANTPPRO`;
    // } else {
    //   document.title = "NSGPRO99"; // fallback
    // }
    const hostname = window.location.hostname.split(".")[0];
    document.title = hostname.toUpperCase();
  }, []);
  return <RouterProvider router={router} />;
}

export default App;
