import en from "./en";
import fr from "./fr";

// Language is chosen once when the page loads:
// 1. ?lang=fr or ?lang=en in the link (for ads), saved for next visits
// 2. the visitor's earlier choice
// 3. French for French/Arabic browsers or visitors in Morocco, else English
const detect = () => {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (fromUrl === "fr" || fromUrl === "en") {
      localStorage.setItem("lang", fromUrl);
      return fromUrl;
    }
    const saved = localStorage.getItem("lang");
    if (saved === "fr" || saved === "en") return saved;
  } catch {
    // storage blocked: fall through to the browser settings
  }
  const languages = navigator.languages?.length
    ? navigator.languages
    : [navigator.language || ""];
  if (languages.some((l) => /^(fr|ar)/i.test(l))) return "fr";
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return zone === "Africa/Casablanca" ? "fr" : "en";
};

export const lang = detect();
export const t = lang === "fr" ? fr : en;
document.documentElement.lang = lang;

// Switching reloads the page so every text animation measures the new text.
export const switchLang = () => {
  const next = lang === "fr" ? "en" : "fr";
  try {
    localStorage.setItem("lang", next);
  } catch {
    // ignore
  }
  const url = new URL(window.location.href);
  url.searchParams.set("lang", next);
  window.location.href = url.toString();
};
