import React, { Suspense } from "react";
import type { JSX, ReactElement } from "react";
import { createBrowserRouter } from "react-router-dom";
import PageLayout from "./Common/PageLayout/PageLayout";
import Loder from "./Common/Loder";
import LedgerDetails from "./Pages/LedgerDetails/LedgerDetails";

/**
 * lazy() that recovers from stale chunks after a redeploy: if a chunk fails to
 * load (old index.js referencing a hashed file that no longer exists), reload
 * the page once to pick up the new build. A sessionStorage flag prevents loops.
 */
const RELOAD_KEY = "chunk-reload-attempted";
const lazy = <T extends React.ComponentType<any>>(
  factory: () => Promise<{ default: T }>
) =>
  React.lazy(async () => {
    try {
      const mod = await factory();
      sessionStorage.removeItem(RELOAD_KEY);
      return mod;
    } catch (err) {
      if (!sessionStorage.getItem(RELOAD_KEY)) {
        sessionStorage.setItem(RELOAD_KEY, "1");
        window.location.reload();
        return new Promise<{ default: T }>(() => {}); // keep loader until reload
      }
      throw err;
    }
  });

// Also handle Vite's preload failures (CSS/JS preloads of dependent chunks)
window.addEventListener("vite:preloadError", (event) => {
  if (!sessionStorage.getItem(RELOAD_KEY)) {
    event.preventDefault();
    sessionStorage.setItem(RELOAD_KEY, "1");
    window.location.reload();
  }
});

// Lazy imports
const Login_New = lazy(() => import("./Pages/Login/Login_New"));
const PendingBet = lazy(() => import("./Pages/PendingBet/PendingBet"));
const Dashboard = lazy(() => import("./Pages/Dashboard/Dashboard"));
const Inplay = lazy(() => import("./Pages/Inplay/Inplay"));
const CasinoHome = lazy(() => import("./Pages/Casino/CasinoHome"));
const Profile = lazy(() => import("./Pages/Profile/Profile"));
const Statement = lazy(() => import("./Pages/Statement/Statement"));
const Ledger = lazy(() => import("./Pages/Ledger/Ledger"));
const Changepassword = lazy(
  () => import("./Pages/Changepassword/Changepassword")
);
const Rule = lazy(() => import("./Pages/Rule/Rule"));
const GameDetails = lazy(() => import("./Pages/GameDetails/GameDetails"));
const Freegames = lazy(() => import("./Pages/Freegames/Freegames"));
const AuraCasinoLobby = lazy(() => import("./Pages/AuraCasino/AuraCasinoLobby"));
const AuraCasinoGame = lazy(() => import("./Pages/AuraCasino/AuraCasinoGame"));
const ThemePage = lazy(() => import("./Common/ThemePage/ThemePage"));
const CasinoMainPage = lazy(
  () => import("./Pages/CasinoDetails/CasinoMainPage")
);

/**
 * Wraps a lazy-loaded component in Suspense with a Loder fallback
 */
const withLoader = (
  Component: React.LazyExoticComponent<() => JSX.Element>
): ReactElement => (
  <Suspense fallback={<Loder />}>
    <Component />
  </Suspense>
);

export const router = createBrowserRouter([
  {
    path: "/login",
    element: withLoader(Login_New),
  },
  {
    path: "/",
    element: withLoader(Login_New),
  },
  {
    path: "/main",
    element: <PageLayout />,
    children: [
      {
        path: "matches",
        element: withLoader(Inplay),
      },
      {
        path: "dashboard",
        element: withLoader(Dashboard),
      },
      {
        path: "pending",
        element: withLoader(PendingBet),
      },
      {
        path: "casino",
        element: withLoader(CasinoHome),
      },
      {
        path: "profile",
        element: withLoader(Profile),
      },
      {
        path: "statement",
        element: withLoader(Statement),
      },
      {
        path: "ledger",
        element: withLoader(Ledger),
      },
      {
        path: "changepassword",
        element: withLoader(Changepassword),
      },
      {
        path: "theme",
        element: withLoader(ThemePage),
      },
      {
        path: "rules",
        element: withLoader(Rule),
      },
      {
        path: "match-deatils/:id/:sportId?",
        element: withLoader(GameDetails),
      },
      {
        path: "freegames",
        element: withLoader(Freegames),
      },
      {
        path: "ledgerDetails/:id",
        element: <LedgerDetails />,
      },
      {
        path: "aura-casino",
        element: withLoader(AuraCasinoLobby),
      },
      {
        path: "aura-casino/:gameId",
        element: withLoader(AuraCasinoGame),
      },
      {
        path: "casino/:id",
        element: <CasinoMainPage />,
      },
    ],
  },
  {
    path: "*",
    element: withLoader(Login_New), // Optionally replace with a 404 component
  },
]);
