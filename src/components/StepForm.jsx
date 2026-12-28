import { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { projectOptions, budgetOptions, packages } from "../constants";
import { track } from "../lib/tracking";
import { sendLead, leadWhatsappUrl } from "../lib/leads";
import { whatsappUrl } from "../lib/whatsapp";

const STEPS = 3;

// Price shown next to each package in step 1
const priceOf = (option) => {
  const pkg = packages.find((p) => p.project === option);
  return pkg ? `From ${pkg.price} MAD` : "";
};

// One choice per row, like the Works and FAQ lists
const Options = ({ options, value, onPick, hint = () => "" }) => (
  <div className="flex flex-col border-t border-white/20">
    {options.map((option) => {
      const selected = value === option;
      return (
        <button
          key={option}
          type="button"
          aria-pressed={selected}
          onClick={() => onPick(option)}
          className={`group flex items-center justify-between gap-4 py-4 text-left uppercase border-b border-white/20 cursor-pointer transition-colors duration-300 hover:text-white ${
            selected ? "text-white" : "text-white/70"
          }`}
        >
          <span className="text-xl transition-transform duration-300 md:text-2xl group-hover:translate-x-2">
            {option}
          </span>
          <span className="flex items-center gap-3 shrink-0">
            {hint(option) && (
              <span className="hidden text-xs tracking-[0.2rem] sm:inline text-white/40">
                {hint(option)}
              </span>
            )}
            <Icon
              icon="lucide:arrow-up-right"
              className={`size-5 transition-transform duration-300 group-hover:rotate-45 ${
                selected ? "text-gold" : ""
              }`}
            />
          </span>
        </button>
      );
    })}
  </div>
);

const Field = ({ label, ...props }) => (
  <label className="flex flex-col group">
    <span className="text-xs tracking-[0.2rem] uppercase text-white/50">
      {label}
    </span>
    <input
      className="w-full py-3 text-xl bg-transparent border-b outline-none md:text-2xl border-white/20 focus:border-white transition-colors duration-300 placeholder:text-white/25"
      {...props}
    />
  </label>
);

const questions = [
  "What do you need?",
  "What is your budget?",
  "Where can we reach you?",
];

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
    if (!form.name.trim()) return setError("Please write your name.");
    if (form.whatsapp.replace(/\D/g, "").length < 8)
      return setError("Please write a WhatsApp number we can reach.");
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
          Request sent
        </p>
        <h2 className="text-3xl uppercase md:text-4xl">
          Thank you, {form.name.trim()}
        </h2>
        <p className="text-lg leading-relaxed md:text-xl text-white/60">
          We received your request and will reply on WhatsApp very soon.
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
          In a hurry? Chat on WhatsApp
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
            <Icon icon="lucide:arrow-left" className="size-4" />
            Back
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
        <h2 className="text-3xl uppercase md:text-4xl">{questions[step]}</h2>

        {step === 0 && (
          <Options
            options={projectOptions}
            value={form.project}
            onPick={pick("project")}
            hint={priceOf}
          />
        )}
        {step === 1 && (
          <Options
            options={budgetOptions}
            value={form.budget}
            onPick={pick("budget")}
          />
        )}
        {step === 2 && (
          <>
            <div className="flex flex-col gap-8">
              <Field
                label="Your name"
                id={`${location}-name`}
                type="text"
                autoComplete="name"
                placeholder="Write your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <Field
                label="WhatsApp number"
                id={`${location}-whatsapp`}
                type="tel"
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
                We couldn't send the form.{" "}
                <a
                  href={leadWhatsappUrl(form)}
                  target="_blank"
                  rel="noopener"
                  onClick={() =>
                    track("whatsapp_click", { location: `${location}-error` })
                  }
                  className="text-white underline underline-offset-4"
                >
                  Send it on WhatsApp instead
                </a>
              </p>
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className="flex items-center justify-between w-full py-4 text-xl uppercase transition-colors duration-300 border-t-2 border-white cursor-pointer md:text-2xl group hover:text-gold hover:border-gold disabled:opacity-50"
            >
              {status === "sending" ? "Sending..." : "Send request"}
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
