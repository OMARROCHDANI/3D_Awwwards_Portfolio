// /style-test (and /qa/style-test): the real site with the Instagram style
// on top. Everything here only runs on that page; the normal site is unchanged.
import { pagePath } from "./market";
import { isRtl } from "./i18n";

export const styleTest = pagePath === "/style-test";

if (styleTest) {
  document.documentElement.classList.add("st-theme");
  import("./styleTest.css");
  if (isRtl) {
    import("@fontsource/ibm-plex-sans-arabic/500.css");
    import("@fontsource/ibm-plex-sans-arabic/700.css");
  }
  const font = document.createElement("link");
  font.rel = "stylesheet";
  font.href =
    "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;700&display=swap";
  document.head.appendChild(font);
  // a test page: keep it out of Google
  const robots = document.createElement("meta");
  robots.name = "robots";
  robots.content = "noindex";
  document.head.appendChild(robots);
}

// Laptop + phone screenshots for the Works mockups
const IMG = "/assets/style-test";
export const deviceShots = {
  1: { desk: `${IMG}/p1-desk.webp`, mob: `${IMG}/p1-mob.webp` },
  2: { desk: `${IMG}/p2-desk.webp`, mob: `${IMG}/p2-mob.webp` },
  3: { desk: `${IMG}/p3-desk.webp`, mob: `${IMG}/p3-mob.webp` },
  4: { desk: `${IMG}/p4-desk.webp` },
  5: { desk: `${IMG}/p5-desk.webp`, mob: `${IMG}/p5-mob.webp` },
};
