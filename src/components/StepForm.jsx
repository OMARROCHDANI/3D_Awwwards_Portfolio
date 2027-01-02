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

// Price shown next to each package in step 1
const priceOf = (option) => {
  const pkg = t.packages.list.find((p) => p.project === option);
  return pkg ? `${pkg.price} ${t.currency ?? "MAD"}` : "";
};

// One big white card per choice, with the price and an arrow
const OptionTiles = ({ options, value, onPick, hint = () => "" }) => (
  <div className="flex flex-col gap-2">
    {options.map((option) => {
      const selected = value === option;
      return (
        <button
          key={option}
          type="button"
          aria-pressed={selected}
          onClick={() => onPick(option)}
          className={`group flex items-center justify-between gap-4 px-4 py-3 sm:px-5 sm:py-4 text-start bg-white border-2 rounded-2xl cursor-pointer transition-colors duration-300 hover:border-black ${
            selected ? "border-black" : "border-black/10"
          }`}
        >
          <span className="text-base font-bold leading-tight sm:text-lg md:text-xl">
            {option}
          </span>
          <span className="flex items-center gap-2 font-bold shrink-0">
            {hint(option) && (
              <span className="text-sm md:text-base" dir="auto">
                {hint(option)}
              </span>
            )}
            <Icon
              icon={selected ? "lucide:check" : "lucide:arrow-right"}
              className={`size-5 transition-transform duration-300 rtl:-scale-x-100 ${
                selected ? "text-gold" : "group-hover:translate-x-1"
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
    <span className="text-base font-medium text-black/60">{label}</span>
    <span className="flex items-center h-16 px-4 bg-white border-2 rounded-2xl border-black/10 focus-within:border-black transition-colors duration-300">
      {prefix && (
        <span
          dir="ltr"
          className="pe-3 me-3 text-lg font-bold border-e-2 border-black/10"
        >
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

// The ad page form: one easy question per step, name and number last.
const StepForm = ({ location = "start" }) => {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: "",
    whatsapp: "",
    project: "",
    budget: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");
  const stepRef = useRef(null);

  // Each new step slides in
  useGSAP(
    () => {
      gsap.from(stepRef.current, {
        autoAlpha: 0,
        x: -20,
        duration: 0.5,
        ease: "power2.out",
      });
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
    if (!form.name.trim()) return setError(t.form.errorName);
    if (phoneDigits(form.whatsapp).length < 8)
      return setError(t.form.errorPhone);
    setError("");
    setStatus("sending");
    const lead = { ...form, whatsapp: fullPhone(form.whatsapp) };
    try {
      await sendLead(lead, e.target.elements["bot-field"].value);
      track("lead", { project: form.project, budget: form.budget, location });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div ref={stepRef} className="flex flex-col gap-6">
        <span className="flex items-center justify-center text-black rounded-full size-20 bg-gold">
          <Icon icon="lucide:check" className="size-10" />
        </span>
        <h2 className="text-4xl font-bold tracking-[-0.04em] rtl:tracking-normal">
          {t.form.thanks} {form.name.trim()}
        </h2>
        <p className="text-lg leading-relaxed md:text-xl text-black/65">
          {t.form.received}
        </p>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener"
          onClick={() =>
            track("whatsapp_click", { location: `${location}-sent` })
          }
          className="flex items-center justify-center gap-3 h-16 text-lg font-bold text-white bg-black rounded-2xl transition-opacity duration-300 hover:opacity-85"
        >
          <WhatsappIcon />
          {t.form.hurry}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col">
      <input
        type="text"
        name="bot-field"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      {/* step counter and progress */}
      <div className="flex items-center justify-between text-sm font-medium text-black/50">
        <span dir="ltr">
          <span className="text-black">0{step + 1}</span> / 0{STEPS}
        </span>
        {step > 0 && (
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            className="flex items-center gap-2 py-1 transition-colors duration-300 cursor-pointer hover:text-black"
          >
            <Icon icon="lucide:arrow-left" className="size-4 rtl:-scale-x-100" />
            {t.form.back}
          </button>
        )}
      </div>
      <div className="grid grid-cols-3 gap-1.5 mt-2.5 mb-5 sm:mb-7">
        {Array.from({ length: STEPS }).map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-colors duration-500 ${
              i <= step ? "bg-black" : "bg-black/15"
            }`}
          />
        ))}
      </div>

      <div ref={stepRef} key={step} className="flex flex-col gap-4 sm:gap-5">
        <h2 className="text-2xl font-bold leading-tight tracking-[-0.04em] rtl:tracking-normal sm:text-3xl md:text-4xl">
          {/* keep French "?" and ":" on the same line as the last word */}
          {t.form.questions[step].replace(/ ([?!:;])/g, "\u00a0$1")}
        </h2>

        {step === 0 && (
          <OptionTiles
            options={t.form.projectOptions}
            value={form.project}
            onPick={pick("project")}
            hint={priceOf}
          />
        )}
        {step === 1 && (
          <OptionTiles
            options={t.form.budgetOptions}
            value={form.budget}
            onPick={pick("budget")}
          />
        )}
        {step === 2 && (
          <>
            <Field
              label={t.form.name}
              id={`${location}-name`}
              type="text"
              autoComplete="name"
              placeholder={t.form.namePlaceholder}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <Field
              label={t.form.whatsappNumber}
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
            {error && (
              <p role="alert" className="text-base font-medium text-red-700">
                {error}
              </p>
            )}
            {status === "error" && (
              <p className="text-base text-black/65">
                {t.form.failed}{" "}
                <a
                  href={leadWhatsappUrl(form)}
                  target="_blank"
                  rel="noopener"
                  onClick={() =>
                    track("whatsapp_click", { location: `${location}-error` })
                  }
                  className="font-bold text-black underline underline-offset-4"
                >
                  {t.form.failedLink}
                </a>
              </p>
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className="flex items-center justify-center w-full gap-3 h-16 mt-1 text-lg font-bold text-white bg-black cursor-pointer rounded-2xl md:text-xl transition-opacity duration-300 hover:opacity-85 disabled:opacity-50"
            >
              {status === "sending" ? t.form.sending : t.form.send}
              <Icon icon="lucide:arrow-right" className="size-5 rtl:-scale-x-100" />
            </button>
          </>
        )}
      </div>
    </form>
  );
};

export default StepForm;
