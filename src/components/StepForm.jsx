import { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import OptionRows from "./OptionRows";
import { t } from "../i18n";
import { track } from "../lib/tracking";
import { sendLead, leadWhatsappUrl } from "../lib/leads";
import { whatsappUrl } from "../lib/whatsapp";

const STEPS = 3;

// Price shown next to each package in step 1
const priceOf = (option) => {
  const pkg = t.packages.list.find((p) => p.project === option);
  return pkg ? `${t.form.from} ${pkg.price} ${t.currency ?? "MAD"}` : "";
};

const Field = ({ label, ...props }) => (
  <label className="flex flex-col group">
    <span className="text-xs tracking-[0.2rem] uppercase text-white/50">
      {label}
    </span>
    <input
      {...props}
      className={`w-full py-3 text-xl bg-transparent border-b outline-none md:text-2xl border-white/20 focus:border-white transition-colors duration-300 placeholder:text-white/25 ${props.className ?? ""}`}
    />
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

  // Each new step slides in like the menu links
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
    if (form.whatsapp.replace(/\D/g, "").length < 8)
      return setError(t.form.errorPhone);
    setError("");
    setStatus("sending");
    try {
      await sendLead(form, e.target.elements["bot-field"].value);
      track("lead", { project: form.project, budget: form.budget, location });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div ref={stepRef} className="flex flex-col gap-6 font-light">
        <p className="text-xs tracking-[0.3rem] uppercase text-gold">
          {t.form.sent}
        </p>
        <h2 className="text-3xl uppercase md:text-4xl">
          {t.form.thanks} {form.name.trim()}
        </h2>
        <p className="text-lg leading-relaxed md:text-xl text-white/60">
          {t.form.received}
        </p>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener"
          onClick={() =>
            track("whatsapp_click", { location: `${location}-sent` })
          }
          className="flex items-center justify-between py-4 text-xl uppercase border-t border-white/20 md:text-2xl group hover:text-gold transition-colors duration-300"
        >
          {t.form.hurry}
          <Icon
            icon="lucide:arrow-up-right"
            className="transition-transform duration-300 size-5 group-hover:rotate-45"
          />
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col font-light"
    >
      <input
        type="text"
        name="bot-field"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      {/* step counter and progress */}
      <div className="flex items-center justify-between text-xs tracking-[0.3rem] uppercase text-white/50">
        <span>
          <span className="text-white">0{step + 1}</span> / 0{STEPS}
        </span>
        {step > 0 && (
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            className="flex items-center gap-2 uppercase transition-colors duration-300 cursor-pointer hover:text-white"
          >
            <Icon icon="lucide:arrow-left" className="size-4 rtl:-scale-x-100" />
            {t.form.back}
          </button>
        )}
      </div>
      <div className="grid grid-cols-3 gap-2 mt-4 mb-10">
        {Array.from({ length: STEPS }).map((_, i) => (
          <div
            key={i}
            className={`h-0.5 transition-colors duration-500 ${
              i <= step ? "bg-white" : "bg-white/15"
            }`}
          />
        ))}
      </div>

      <div ref={stepRef} key={step} className="flex flex-col gap-8">
        <h2 className="text-3xl uppercase md:text-4xl">{t.form.questions[step]}</h2>

        {step === 0 && (
          <OptionRows
            options={t.form.projectOptions}
            value={form.project}
            onPick={pick("project")}
            hint={priceOf}
          />
        )}
        {step === 1 && (
          <OptionRows
            options={t.form.budgetOptions}
            value={form.budget}
            onPick={pick("budget")}
          />
        )}
        {step === 2 && (
          <>
            <div className="flex flex-col gap-8">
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
                id={`${location}-whatsapp`}
                type="tel"
                dir="ltr"
                className="rtl:text-right"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+212 6 .."
                value={form.whatsapp}
                onChange={(e) =>
                  setForm({ ...form, whatsapp: e.target.value })
                }
              />
            </div>
            {error && (
              <p role="alert" className="text-base md:text-lg text-gold">
                {error}
              </p>
            )}
            {status === "error" && (
              <p className="text-base md:text-lg text-white/60">
                {t.form.failed}{" "}
                <a
                  href={leadWhatsappUrl(form)}
                  target="_blank"
                  rel="noopener"
                  onClick={() =>
                    track("whatsapp_click", { location: `${location}-error` })
                  }
                  className="text-white underline underline-offset-4"
                >
                  {t.form.failedLink}
                </a>
              </p>
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className="flex items-center justify-between w-full py-4 text-xl uppercase transition-colors duration-300 border-t-2 border-white cursor-pointer md:text-2xl group hover:text-gold hover:border-gold disabled:opacity-50"
            >
              {status === "sending" ? t.form.sending : t.form.send}
              <Icon
                icon="lucide:arrow-up-right"
                className="transition-transform duration-300 size-6 group-hover:rotate-45"
              />
            </button>
          </>
        )}
      </div>
    </form>
  );
};

export default StepForm;
