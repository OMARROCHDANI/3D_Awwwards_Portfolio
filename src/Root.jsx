import { lazy, Suspense } from "react";
import { t } from "./i18n";

// Two pages: the main site, and /start (the page ads point to).
// Each is loaded on its own so the ad page stays light.
const App = lazy(() => import("./App.jsx"));
const StartPage = lazy(() => import("./pages/StartPage.jsx"));

const isStartPage = window.location.pathname.replace(/\/+$/, "") === "/start";
if (!isStartPage) document.title = t.docTitle;

const Root = () => (
  <Suspense fallback={null}>{isStartPage ? <StartPage /> : <App />}</Suspense>
);

export default Root;
