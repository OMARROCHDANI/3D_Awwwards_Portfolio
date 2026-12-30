import { lazy, Suspense } from "react";
import { t } from "./i18n";
import { pagePath } from "./market";
// /style-test: the same site with the Instagram style on top (see styleTest.js)
import "./styleTest";

// Two pages: the main site, and /start (the page ads point to).
// The Qatar version uses the same pages under /qa (/qa, /qa/start).
// Each is loaded on its own so the ad page stays light.
const App = lazy(() => import("./App.jsx"));
const StartPage = lazy(() => import("./pages/StartPage.jsx"));

const isStartPage = pagePath === "/start";
if (!isStartPage) document.title = t.docTitle;

const Root = () => (
  <Suspense fallback={null}>{isStartPage ? <StartPage /> : <App />}</Suspense>
);

export default Root;
