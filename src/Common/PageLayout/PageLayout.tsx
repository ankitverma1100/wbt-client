import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../../Component/Header/Header";
import AppSidebar from "../../Component/LeftSide/AppSidebar";
import Footer from "../Footer";
import { useGetUserBalanceQuery } from "../../store/service/userServices/userServices";

/** Page-type class used by the unicric stylesheet to size the centre column. */
const getPageClass = (pathname: string) => {
  if (pathname.includes("/match-deatils/") || /\/main\/casino\/[^/]+/.test(pathname))
    return "detail-page";
  if (/\/main\/(dashboard|matches)\b/.test(pathname)) return "home-page";
  if (/\/main\/(casino|freegames|aura-casino)\b/.test(pathname)) return "list-page";
  return "report-page";
};

const PageLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();

  const { data: userBalance } = useGetUserBalanceQuery(undefined, {
    pollingInterval: 1000,
    refetchOnMountOrArgChange: true,
  });

  // Close the mobile sidebar whenever the route changes.
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  const pageClass = getPageClass(pathname);

  return (
    <div className="wrapper">
      <Header
        onMenuClick={() => setSidebarOpen(true)}
        userBalance={userBalance?.data}
      />

      <div className="main-container">
        <AppSidebar visible={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div
          className={`center-main-container ${pageClass}`}>
          <Outlet />
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PageLayout;
