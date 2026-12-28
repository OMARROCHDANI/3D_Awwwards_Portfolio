import { Fragment } from "react";
import { lang, languages, switchLang } from "../i18n";

const labels = { fr: "FR", en: "EN", ar: "AR" };
const names = { fr: "Français", en: "English", ar: "العربية" };

// "FR · EN · AR": the current language is solid, the others faded.
// On small phones only the two other languages show, to save space.
const LangSwitch = ({ tone = "dark", className = "" }) => {
  const on = tone === "light" ? "text-white" : "text-black";
  const off =
    tone === "light"
      ? "text-white/40 hover:text-white"
      : "text-black/40 hover:text-black";
  const dot = tone === "light" ? "text-white/40" : "text-black/40";

  const list = (codes) =>
    codes.map((code, i) => (
      <Fragment key={code}>
        {i > 0 && <span className={dot}>&nbsp;·&nbsp;</span>}
        <button
          type="button"
          onClick={() => switchLang(code)}
          aria-label={names[code]}
          aria-current={code === lang ? "true" : undefined}
          className={`cursor-pointer py-2 transition-colors duration-300 ${
            code === lang ? on : off
          }`}
        >
          {labels[code]}
        </button>
      </Fragment>
    ));

  return (
    <div
      dir="ltr"
      className={`text-sm font-light tracking-[0.2rem] sm:tracking-[0.3rem] uppercase whitespace-nowrap ${className}`}
    >
      <span className="hidden sm:inline">{list(languages)}</span>
      <span className="sm:hidden">
        {list(languages.filter((code) => code !== lang))}
      </span>
    </div>
  );
};

export default LangSwitch;
