import { useEffect, useState } from "react";
import { t, lang, languages, switchLang, isRtl } from "../i18n";
import { market, homePath } from "../market";
import { track } from "../lib/tracking";
import { sendLead, leadWhatsappUrl } from "../lib/leads";
import { whatsappUrl } from "../lib/whatsapp";
import { fullPhone, phoneDigits } from "../lib/phone";
import WhatsappIcon from "../components/WhatsappIcon";

// /form (and /qa/form): one screen, 3 numbered questions, big buttons.
// Made to be sent on WhatsApp to people who are not used to websites:
// no menu, no steps, no web words, a voice-note option for those who
// prefer to talk.
const s = t.simple;
const names = { fr: "FR", en: "EN", ar: "العربية" };

// Prices in the words people use: DH / درهم in Morocco, QAR / ريال in Qatar
const currency =
  market.code === "qa" ? t.currency : isRtl ? "درهم" : "DH";
const prices = t.packages.list.map((p) => `${s.from} ${p.price} ${currency}`);
const hints = [prices[0], prices[1], s.help];

const Badge = ({ n }) => (
  <span className="flex items-center justify-center text-base font-bold text-white bg-black rounded-full size-9 shrink-0">
    {n}
  </span>
);

const Question = ({ n, children }) => (
  <span className="flex items-center gap-3 mb-3 text-xl font-bold tracking-[-0.02em] rtl:tracking-normal">
    <Badge n={n} />
    {children}
  </span>
);

const FormPage = () => {
  const [form, setForm] = useState({ name: "", whatsapp: "", choice: -1 });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = s.docTitle;
  }, []);

  // what goes in the sheet: the package name the team already uses
  const lead = () => ({
    name: form.name.trim(),
    whatsapp: fullPhone(form.whatsapp),
    project: form.choice >= 0 ? s.choices[form.choice][1] : "",
    budget: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError(t.form.errorName);
    if (phoneDigits(form.whatsapp).length < 8)
      return setError(t.form.errorPhone);
    setError("");
    setStatus("sending");
    try {
      await sendLead(lead(), e.target.elements["bot-field"].value);
      track("lead", { project: lead().project, location: "form" });
      setStatus("sent");
      window.scrollTo({ top: 0 });
    } catch {
      setStatus("error");
    }
  };

  const logo = (
    <a href={homePath} dir="ltr" className="text-xl font-bold tracking-[-0.04em]">
      Tamkeen<span className="text-gold">.</span>
    </a>
  );

  if (status === "sent") {
    return (
      <main className="flex justify-center min-h-screen px-5 py-6 bg-[#f3f2ee] text-black">
        <div className="flex flex-col w-full max-w-md">
          {logo}
          <div className="flex flex-col justify-center flex-1 gap-6 py-10">
            <span className="flex items-center justify-center text-5xl font-bold text-black rounded-full size-24 bg-gold">
              ✓
            </span>
            <h1 className="text-5xl font-bold tracking-[-0.045em] rtl:tracking-normal rtl:leading-tight">
              {s.thanks} {form.name.trim()}
              <span className="text-gold">!</span>
            </h1>
            <p className="text-xl leading-relaxed text-black/70">
              {t.form.received}
            </p>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener"
              onClick={() => track("whatsapp_click", { location: "form-sent" })}
              className="flex items-center justify-center gap-3 h-16 text-xl font-bold text-white bg-black rounded-2xl"
            >
              <WhatsappIcon />
              {s.whatsapp}
            </a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex justify-center min-h-screen px-5 py-6 bg-[#f3f2ee] text-black">
      <div className="w-full max-w-md">
        <header className="flex items-center justify-between gap-4">
          {logo}
          {languages.length > 1 && (
            <div dir="ltr" className="flex gap-1 p-1 bg-white border-2 rounded-full border-black/10">
              {languages.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => switchLang(code)}
                  aria-current={code === lang ? "true" : undefined}
                  className={`px-3.5 py-1.5 text-base font-bold rounded-full cursor-pointer ${
                    code === lang ? "bg-black text-white" : "text-black/60"
                  }`}
                >
                  {names[code]}
                </button>
              ))}
            </div>
          )}
        </header>

        <h1 className="mt-8 text-[40px] font-bold leading-[0.98] tracking-[-0.045em] rtl:tracking-normal rtl:leading-[1.25]">
          {s.title}
          <span className="text-gold">.</span>
        </h1>
        <p className="mt-3 text-lg text-black/65">{s.sub}</p>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6 mt-8">
          <input
            type="text"
            name="bot-field"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <label className="flex flex-col">
            <Question n={1}>{s.name}</Question>
            <input
              type="text"
              autoComplete="name"
              placeholder={s.namePlaceholder}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="h-16 px-4 text-xl bg-white border-2 outline-none rounded-2xl border-black/10 focus:border-black placeholder:text-black/35"
            />
          </label>

          <label className="flex flex-col">
            <Question n={2}>{s.phone}</Question>
            <span
              dir="ltr"
              className="flex items-center h-16 px-4 bg-white border-2 rounded-2xl border-black/10 focus-within:border-black"
            >
              <span className="pe-3 me-3 text-xl font-bold border-e-2 border-black/10">
                {market.dial}
              </span>
              <input
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder={market.phoneExample}
                value={form.whatsapp}
                onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                className="w-full min-w-0 text-xl bg-transparent outline-none placeholder:text-black/35"
              />
            </span>
          </label>

          <div className="flex flex-col">
            <span id="form-need">
              <Question n={3}>{s.need.replace(/ ([?!:;])/g, "\u00a0$1")}</Question>
            </span>
            <div role="radiogroup" aria-labelledby="form-need" className="flex flex-col gap-2.5">
              {s.choices.map(([label], i) => {
                const on = form.choice === i;
                return (
                  <button
                    key={label}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setForm({ ...form, choice: i })}
                    className={`flex items-center justify-between gap-4 px-5 py-4 text-start bg-white border-2 rounded-2xl cursor-pointer ${
                      on ? "border-black" : "border-black/10"
                    }`}
                  >
                    <span>
                      <span className="block text-xl font-bold leading-tight">
                        {label}
                      </span>
                      <span className="block mt-1 text-base text-black/60">
                        {hints[i]}
                      </span>
                    </span>
                    <span
                      className={`rounded-full size-7 shrink-0 ${
                        on ? "border-[9px] border-black" : "border-2 border-black/30"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {error && (
            <p role="alert" className="text-lg font-bold text-red-700">
              {error}
            </p>
          )}
          {status === "error" && (
            <p className="text-lg text-black/70">
              {t.form.failed}{" "}
              <a
                href={leadWhatsappUrl(lead())}
                target="_blank"
                rel="noopener"
                className="font-bold underline underline-offset-4"
              >
                {t.form.failedLink}
              </a>
            </p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="h-[72px] text-2xl font-bold text-black cursor-pointer bg-gold rounded-2xl disabled:opacity-60"
          >
            {status === "sending" ? s.sending : `${s.send} ✓`}
          </button>
        </form>

        {/* for people who prefer to talk: open WhatsApp and send a voice note */}
        <div className="flex items-center gap-3 mt-10 text-base text-black/55 before:flex-1 before:h-px before:bg-black/20 after:flex-1 after:h-px after:bg-black/20">
          {s.talk}
        </div>
        <a
          href={whatsappUrl(s.voiceMessage)}
          target="_blank"
          rel="noopener"
          onClick={() => track("whatsapp_click", { location: "form-voice" })}
          className="flex items-center justify-center gap-3 mt-4 text-lg font-bold border-2 border-black h-16 rounded-2xl"
        >
          <WhatsappIcon />
          {s.voice}
        </a>
        <p className="mt-3 text-base text-center text-black/60">{s.voiceHint}</p>
        <p className="mt-6 mb-4 text-base font-bold text-center text-black/75">
          {s.free}
        </p>
      </div>
    </main>
  );
};

export default FormPage;
