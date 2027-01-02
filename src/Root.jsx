import { lazy, Suspense } from "react";
import { t } from "./i18n";
import { pagePath } from "./market";
// The Tamkeen style on top of every page (see theme.js)
import "./theme";

// Three pages: the main site, /start (the page ads point to) and /form.
// The Qatar version uses the same pages under /qa (/qa, /qa/start).
// Each is loaded on its own so the ad page stays light.
const App = lazy(() => import("./App.jsx"));
const StartPage = lazy(() => import("./pages/StartPage.jsx"));
// /form: the simple one-screen form sent on WhatsApp
const FormPage = lazy(() => import("./pages/FormPage.jsx"));

const isStartPage = pagePath === "/start";
const isFormPage = pagePath === "/form";
if (!isStartPage && !isFormPage) document.title = t.docTitle;

const Root = () => (
  <Suspense fallback={null}>
    {isStartPage ? <StartPage /> : isFormPage ? <FormPage /> : <App />}
  </Suspense>
);

export default Root;
