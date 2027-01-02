import { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { t } from "../i18n";
import { market } from "../market";
import { track } from "../lib/tracking";
import { sendLead, leadWhatsappUrl } from "../lib/leads";
import { whatsappUrl } from "../lib/whatsapp";
import { fullPhone, phoneDigits } from "../lib/phone";
import WhatsappIcon from "./WhatsappIcon";

const STEPS = 3;
const f = t.form;

// French puts a space before "?" and ":": keep them on the same line
const keepTogether = (text) => text.replace(/ ([?!:;])/g, "\u00a0$1");

// Details under each project choice: delivery time and price for the
// packages, a short note for "redesign" and "not sure yet"
const projectInfo = (option, i) => {
  const pkg = t.packages.list.find((p) => p.project === option);
  if (pkg) return { sub: pkg.timeline, price: `${pkg.price} ${t.currency ?? "MAD"}` };
  return { sub: i === 3 ? f.hintRedesign : f.hintUnsure, price: "" };
};

// Labeled steps: 1 Project · 2 Budget · 3 Contact
const Stepper = ({ step }) => (
  <ol className="flex items-center gap-2 sm:gap-3">
    {f.steps.map((label, i) => {
      const done = i < step;
      const current = i === step;
      return (
        <li key={label} className="flex items-center flex-1 min-w-0 gap-2 last:flex-none sm:gap-3">
          <span
            className={`flex items-center justify-center text-sm font-bold rounded-full size-7 shrink-0 transition-colors duration-300 ${
              done || current ? "bg-black text-white" : "bg-black/10 text-black/50"
            }`}
          >
            {done ? <Icon icon="lucide:check" className="size-4" /> : i + 1}
          </span>
          <span
            className={`text-sm font-bold truncate ${
              current ? "text-black" : "hidden sm:inline text-black/45"
            }`}
          >
            {label}
          </span>
          {i < STEPS - 1 && (
            <span className={`flex-1 h-0.5 rounded-full ${done ? "bg-black" : "bg-black/10"}`} />
          )}
        </li>
      );
    })}
  </ol>
);

// One big white card per choice. On computers they sit in two columns.
const OptionTiles = ({ options, value, onPick, info }) => (
  <div className="grid gap-2 sm:gap-3 lg:grid-cols-2">
    {options.map((option, i) => {
      const selected = value === option;
      const { sub, price } = info ? info(option, i) : {};
      return (
        <button
          key={option}
          type="button"
          aria-pressed={selected}
          onClick={() => onPick(option)}
          className={`group flex items-center justify-between gap-4 px-4 py-3 sm:px-5 sm:py-4 lg:py-5 text-start bg-white border-2 rounded-2xl cursor-pointer transition-all duration-300 hover:border-black hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-14px_rgba(0,0,0,0.35)] ${
            selected ? "border-black" : "border-black/10"
          }`}
        >
          <span className="min-w-0">
            <span className="block text-base font-bold leading-tight sm:text-lg lg:text-xl">
              {option}
            </span>
            {sub && (
              <span className="hidden mt-1 text-sm sm:block text-black/55">{sub}</span>
            )}
          </span>
          <span className="flex items-center gap-2 font-bold shrink-0">
            {price && (
              <span className="text-sm sm:text-base" dir="auto">
                {price}
              </span>
            )}
            <Icon
              icon={selected ? "lucide:check" : "lucide:arrow-right"}
              className={`size-5 transition-transform duration-300 rtl:-scale-x-100 ${
                selected ? "text-gold" : "group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
              }`}
            />
          </span>
        </button>
      );
    })}
  </div>
);

const Field = ({ label, prefix, ...props }) => (
  <label className="flex flex-col gap-2">
    <span className="text-sm font-bold sm:text-base text-black/70">{label}</span>
    <span className="flex items-center px-4 bg-white border-2 h-14 sm:h-16 rounded-2xl border-black/10 focus-within:border-black transition-colors duration-300">
      {prefix && (
        <span dir="ltr" className="pe-3 me-3 text-lg font-bold border-e-2 border-black/10">
          {prefix}
        </span>
      )}
      <input
        {...props}
        className={`w-full min-w-0 text-lg bg-transparent outline-none md:text-xl placeholder:text-black/35 ${props.className ?? ""}`}
      />
    </span>
  </label>
);

// The ad page quote form: one easy question per step, name and number last.
const StepForm = ({ location = "start" }) => {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: "", whatsapp: "", project: "", budget: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");
  const stepRef = useRef(null);

  // Each new step slides in
  useGSAP(
    () => {
      gsap.from(stepRef.current, { autoAlpha: 0, x: -20, duration: 0.5, ease: "power2.out" });
    },
    { dependencies: [step, status] },
  );

  // Choosing a package card fills step 1 and moves on
  useEffect(() => {
    const onChoose = (e) => {
      setForm((current) => ({ ...current, project: e.detail }));
      setStep((current) => (current === 0 ? 1 : current));
    };
    window.addEventListener("choose-project", onChoose);
    return () => window.removeEventListener("choose-project", onChoose);
  }, []);

  const pick = (key) => (value) => {
    setForm({ ...form, [key]: value });
    setStep(step + 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError(f.errorName);
    if (phoneDigits(form.whatsapp).length < 8) return setError(f.errorPhone);
    setError("");
    setStatus("sending");
    try {
      await sendLead(
        { ...form, whatsapp: fullPhone(form.whatsapp) },
        e.target.elements["bot-field"].value,
      );
      track("lead", { project: form.project, budget: form.budget, location });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div ref={stepRef} className="flex flex-col gap-6 py-4 lg:py-10">
        <span className="flex items-center justify-center text-black rounded-full size-20 bg-gold">
          <Icon icon="lucide:check" className="size-10" />
        </span>
        <h2 className="text-4xl font-bold tracking-[-0.04em] rtl:tracking-normal lg:text-5xl">
          {f.thanks} {form.name.trim()}
        </h2>
        <p className="text-lg leading-relaxed md:text-xl text-black/65">{f.received}</p>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener"
          onClick={() => track("whatsapp_click", { location: `${location}-sent` })}
          className="flex items-center justify-center gap-3 h-16 text-lg font-bold text-white bg-black rounded-2xl transition-opacity duration-300 hover:opacity-85"
        >
          <WhatsappIcon />
          {f.hurry}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col">
      <input type="text" name="bot-field" className="hidden" tabIndex={-1} autoComplete="off" />

      {/* card title: shown on bigger screens, phones go straight to the question */}
      <div className="hidden mb-6 sm:block">
        <p className="text-2xl font-bold tracking-[-0.03em] rtl:tracking-normal lg:text-[28px]">
          {f.cardTitle}
          <span className="text-gold">.</span>
        </p>
        <p className="mt-1 text-base text-black/55">{f.cardSub}</p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <Stepper step={step} />
        </div>
        {step > 0 && (
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            className="flex items-center gap-1.5 py-1 text-sm font-bold transition-colors duration-300 cursor-pointer text-black/55 shrink-0 hover:text-black"
          >
            <Icon icon="lucide:arrow-left" className="size-4 rtl:-scale-x-100" />
            {f.back}
          </button>
        )}
      </div>
      <div className="h-px my-5 sm:my-6 bg-black/10" />

      <div ref={stepRef} key={step} className="flex flex-col gap-4 sm:gap-5">
        <h2 className="text-2xl font-bold leading-tight tracking-[-0.04em] rtl:tracking-normal sm:text-3xl lg:text-4xl">
          {keepTogether(f.questions[step])}
        </h2>

        {step === 0 && (
          <OptionTiles
            options={f.projectOptions}
            value={form.project}
            onPick={pick("project")}
            info={projectInfo}
          />
        )}
        {step === 1 && (
          <OptionTiles options={f.budgetOptions} value={form.budget} onPick={pick("budget")} />
        )}
        {step === 2 && (
          <>
            <div className="grid gap-4 lg:grid-cols-2">
              <Field
                label={f.name}
                id={`${location}-name`}
                type="text"
                autoComplete="name"
                placeholder={f.namePlaceholder}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <Field
                label={f.whatsappNumber}
                prefix={market.dial}
                id={`${location}-whatsapp`}
                type="tel"
                dir="ltr"
                className="rtl:text-right"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder={market.phoneExample}
                value={form.whatsapp}
                onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
              />
            </div>
            {error && (
              <p role="alert" className="text-base font-bold text-red-700">
                {error}
              </p>
            )}
            {status === "error" && (
              <p className="text-base text-black/65">
                {f.failed}{" "}
                <a
                  href={leadWhatsappUrl(form)}
                  target="_blank"
                  rel="noopener"
                  onClick={() => track("whatsapp_click", { location: `${location}-error` })}
                  className="font-bold text-black underline underline-offset-4"
                >
                  {f.failedLink}
                </a>
              </p>
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className="flex items-center justify-center w-full h-16 gap-3 text-lg font-bold text-white bg-black cursor-pointer rounded-2xl md:text-xl transition-opacity duration-300 hover:opacity-85 disabled:opacity-50"
            >
              {status === "sending" ? f.sending : f.send}
              <Icon icon="lucide:arrow-right" className="size-5 rtl:-scale-x-100" />
            </button>
            <p className="flex items-center gap-2 text-sm text-black/50">
              <Icon icon="lucide:lock" className="size-4 shrink-0" />
              {f.privacy}
            </p>
          </>
        )}
      </div>

      {/* what happens next, in three short points (hidden on small phones to keep the form on screen) */}
      <ul className="hidden gap-3 pt-5 mt-6 text-sm font-bold border-t sm:grid sm:grid-cols-3 border-black/10 text-black/70">
        {f.trust.map((point) => (
          <li key={point} className="flex items-center gap-2">
            <Icon icon="lucide:check" className="size-4 text-gold shrink-0" />
            {point}
          </li>
        ))}
      </ul>
    </form>
  );
};

export default StepForm;
