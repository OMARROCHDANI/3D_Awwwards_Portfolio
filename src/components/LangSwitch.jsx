import { lang, switchLang } from "../i18n";

// "FR · EN": the current language is solid, the other one faded.
// On small phones only the other language shows, to save space.
const LangSwitch = ({ tone = "dark", className = "" }) => {
  const on = tone === "light" ? "text-white" : "text-black";
  const off =
    tone === "light"
      ? "text-white/40 group-hover:text-white"
      : "text-black/40 group-hover:text-black";
  return (
    <button
      type="button"
      onClick={switchLang}
      aria-label={lang === "fr" ? "Switch to English" : "Passer en français"}
      className={`group text-sm font-light tracking-[0.2rem] sm:tracking-[0.3rem] uppercase whitespace-nowrap cursor-pointer ${className}`}
    >
      <span className={`transition-colors duration-300 ${lang === "fr" ? `${on} hidden sm:inline` : off}`}>
        FR
      </span>
      <span className={`hidden sm:inline ${tone === "light" ? "text-white/40" : "text-black/40"}`}>
        {" · "}
      </span>
      <span className={`transition-colors duration-300 ${lang === "en" ? `${on} hidden sm:inline` : off}`}>
        EN
      </span>
    </button>
  );
};

export default LangSwitch;
