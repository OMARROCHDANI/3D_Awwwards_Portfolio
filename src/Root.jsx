import { lazy, Suspense } from "react";

// Two pages: the main site, and /start (the page ads point to).
// Each is loaded on its own so the ad page stays light.
const App = lazy(() => import("./App.jsx"));
const StartPage = lazy(() => import("./pages/StartPage.jsx"));

const Root = () => {
  const isStartPage =
    window.location.pathname.replace(/\/+$/, "") === "/start";
  const Page = isStartPage ? StartPage : App;
  return (
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  );
};

export default Root;
