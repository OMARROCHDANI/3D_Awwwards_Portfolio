import { lazy, Suspense } from "react";
import { t } from "./i18n";
import { pagePath } from "./market";

// Two pages: the main site, and /start (the page ads point to).
// The Qatar version uses the same pages under /qa (/qa, /qa/start).
// Each is loaded on its own so the ad page stays light.
const App = lazy(() => import("./App.jsx"));
const StartPage = lazy(() => import("./pages/StartPage.jsx"));
// Test of the Instagram style on a full page, not linked anywhere
const StylePreview = lazy(() => import("./pages/StylePreview.jsx"));

const isStartPage = pagePath === "/start";
const isStyleTest = pagePath === "/style-test";
if (!isStartPage && !isStyleTest) document.title = t.docTitle;

const Root = () => (
  <Suspense fallback={null}>
    {isStyleTest ? <StylePreview /> : isStartPage ? <StartPage /> : <App />}
  </Suspense>
);

export default Root;
