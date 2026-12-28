import en from "./en";
import fr from "./fr";
import ar from "./ar";

const texts = { en, fr, ar };
export const languages = ["fr", "en", "ar"];

// Language is chosen once when the page loads:
// 1. ?lang=fr|en|ar in the link (for ads), saved for next visits
// 2. the visitor's earlier choice
// 3. Arabic browsers → Arabic; French browsers or visitors in Morocco →
//    French; everyone else → English
const detect = () => {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (languages.includes(fromUrl)) {
      localStorage.setItem("lang", fromUrl);
      return fromUrl;
    }
    const saved = localStorage.getItem("lang");
    if (languages.includes(saved)) return saved;
  } catch {
    // storage blocked: fall through to the browser settings
  }
  const browser = navigator.languages?.length
    ? navigator.languages
    : [navigator.language || ""];
  const first = (browser[0] || "").toLowerCase();
  if (first.startsWith("ar")) return "ar";
  if (browser.some((l) => /^fr/i.test(l))) return "fr";
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return zone === "Africa/Casablanca" ? "fr" : "en";
};

export const lang = detect();
export const t = texts[lang];
export const isRtl = lang === "ar";

document.documentElement.lang = lang;
document.documentElement.dir = isRtl ? "rtl" : "ltr";

// The Arabic font is only downloaded for Arabic visitors
if (isRtl) {
  import("@fontsource/ibm-plex-sans-arabic/300.css");
  import("@fontsource/ibm-plex-sans-arabic/400.css");
}

// Switching reloads the page so every text animation measures the new text.
export const switchLang = (next) => {
  if (next === lang) return;
  try {
    localStorage.setItem("lang", next);
  } catch {
    // ignore
  }
  const url = new URL(window.location.href);
  url.searchParams.set("lang", next);
  window.location.href = url.toString();
};
