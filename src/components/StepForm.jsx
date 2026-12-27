import { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { projectOptions, budgetOptions } from "../constants";
import { track } from "../lib/tracking";
import { sendLead, leadWhatsappUrl } from "../lib/leads";
import { whatsappUrl } from "../lib/whatsapp";

const STEPS = 3;

const Options = ({ options, value, onPick }) => (
  <div className="flex flex-col items-start gap-3">
    {options.map((option) => (
      <button
        key={option}
        type="button"
        aria-pressed={value === option}
        onClick={() => onPick(option)}
        className={`text-2xl md:text-3xl uppercase text-left cursor-pointer transition-all duration-300 hover:translate-x-2 ${
          value === option ? "text-white" : "text-white/60 hover:text-white"
        }`}
      >
        {"{ "}
        {option}
        {" }"}
      </button>
    ))}
  </div>
);

const Field = ({ label, ...props }) => (
  <label className="flex flex-col group">
    <span className="text-sm tracking-[0.2rem] uppercase text-white/60">
      {label}
    </span>
    <div className="w-full h-px my-2 transition-colors duration-300 bg-white/30 group-focus-within:bg-white" />
    <input
      className="w-full text-2xl bg-transparent outline-none md:text-3xl placeholder:text-white/25"
      {...props}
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
        <h2 className="text-4xl uppercase md:text-5xl">
          Thank you, {form.name.trim()}
        </h2>
        <div className="w-full h-px bg-white/30" />
        <p className="text-xl leading-relaxed md:text-2xl text-white/60">
          We received your request and will reply on WhatsApp very soon.
        </p>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener"
          onClick={() => track("whatsapp_click", { location: `${location}-sent` })}
          className="text-sm tracking-[0.2rem] uppercase text-white/60 hover:text-gold transition-colors duration-300"
        >
          In a hurry? {"{ Chat on WhatsApp }"}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col font-light">
      <input
        type="text"
        name="bot-field"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />
      <div className="flex items-center justify-between text-sm tracking-[0.2rem] md:tracking-[0.3rem] uppercase text-white/60">
        <span>
          Step 0{step + 1} / 0{STEPS}
        </span>
        {step > 0 && (
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            className="uppercase transition-colors duration-300 cursor-pointer hover:text-white"
          >
            ← Back
          </button>
        )}
      </div>
      <div className="relative w-full h-px mt-4 mb-8 bg-white/20">
        <div
          className="absolute inset-y-0 left-0 transition-all duration-500 bg-white"
          style={{ width: `${((step + 1) / STEPS) * 100}%` }}
        />
      </div>

      <div ref={stepRef} key={step} className="flex flex-col gap-8">
        {step === 0 && (
          <>
            <h2 className="text-3xl uppercase md:text-4xl">What do you need?</h2>
            <Options
              options={projectOptions}
              value={form.project}
              onPick={pick("project")}
            />
          </>
        )}
        {step === 1 && (
          <>
            <h2 className="text-3xl uppercase md:text-4xl">Your budget?</h2>
            <Options
              options={budgetOptions}
              value={form.budget}
              onPick={pick("budget")}
            />
          </>
        )}
        {step === 2 && (
          <>
            <h2 className="text-3xl uppercase md:text-4xl">
              Where can we reach you?
            </h2>
            <Field
              label="Your name"
              id={`${location}-name`}
              type="text"
              autoComplete="name"
              placeholder="write your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <Field
              label="WhatsApp"
              id={`${location}-whatsapp`}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+212 6 .."
              value={form.whatsapp}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
            />
            {error && (
              <p role="alert" className="text-base md:text-xl text-gold">
                {error}
              </p>
            )}
            {status === "error" && (
              <p className="text-base md:text-xl text-white/60">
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
              className="flex items-center gap-3 text-2xl uppercase transition-all duration-300 cursor-pointer md:text-3xl w-fit hover:gap-6 hover:text-gold disabled:opacity-50"
            >
              {status === "sending" ? "Sending..." : "Send request"}
              <Icon icon="lucide:arrow-up-right" className="size-7" />
            </button>
          </>
        )}
      </div>
    </form>
  );
};

export default StepForm;
