import { Icon } from "@iconify/react/dist/iconify.js";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useState } from "react";
import { leadFormSteps } from "../constants";
import { getAttribution, track } from "../lib/tracking";
import { whatsappLink } from "../lib/whatsapp";
import CtaButton from "./CtaButton";

const DRAFT_KEY = "tamkeen-lead-draft";
const CONTACT_STEP = leadFormSteps.length;
const TOTAL_STEPS = leadFormSteps.length + 1;

const loadDraft = () => {
  try {
    return JSON.parse(localStorage.getItem(DRAFT_KEY)) || {};
  } catch {
    return {};
  }
};

const saveDraft = (answers) => {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(answers));
  } catch {
    // storage blocked; the form still works, it just won't remember answers
  }
};

const clearDraft = () => {
  try {
    localStorage.removeItem(DRAFT_KEY);
  } catch {
    // nothing to clear
  }
};

const firstOpenStep = (answers) => {
  const index = leadFormSteps.findIndex((step) => !answers[step.key]);
  return index === -1 ? CONTACT_STEP : index;
};

const summaryMessage = (answers) =>
  [
    `Hi Tamkeen, I'm ${answers.name || ""}.`,
    answers.package && `Package: ${answers.package}.`,
    answers.need && `I need: ${answers.need}.`,
    answers.business && `Business: ${answers.business}.`,
    answers.budget && `Budget: ${answers.budget}.`,
  ]
    .filter(Boolean)
    .join(" ");

// Step-by-step "free proposal" form. Submissions go to Netlify Forms
// (the matching hidden form is in index.html).
const LeadForm = ({ prefill = {}, location = "inline", onDone }) => {
  const [answers, setAnswers] = useState(() => ({
    ...loadDraft(),
    ...prefill,
  }));
  const [step, setStep] = useState(() =>
    firstOpenStep({ ...loadDraft(), ...prefill }),
  );
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");
  const stepRef = useRef(null);

  useGSAP(() => {
    gsap.from(stepRef.current, {
      x: 30,
      opacity: 0,
      duration: 0.4,
      ease: "power3.out",
    });
  }, [step, status]);

  const update = (key, value) => {
    const next = { ...answers, [key]: value };
    setAnswers(next);
    saveDraft(next);
    return next;
  };

  const choose = (key, value) => {
    update(key, value);
    track("form_step", { step: key, value, location });
    setStep((current) => current + 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = (answers.name || "").trim();
    const phoneDigits = (answers.whatsapp || "").replace(/\D/g, "");
    if (!name) return setError("Please enter your name.");
    if (phoneDigits.length < 8)
      return setError("Please enter a WhatsApp number we can reach you on.");

    setError("");
    setStatus("sending");
    const payload = {
      "form-name": "project",
      "bot-field": e.target.elements["bot-field"]?.value || "",
      need: answers.need || "",
      business: answers.business || "",
      budget: answers.budget || "",
      package: answers.package || "",
      name,
      whatsapp: answers.whatsapp.trim(),
      location,
      ...getAttribution(),
    };
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(payload).toString(),
      });
      if (!res.ok) throw new Error(`Form returned ${res.status}`);
      track("lead", {
        need: payload.need,
        business: payload.business,
        budget: payload.budget,
        location,
      });
      clearDraft();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent" || status === "error") {
    const sent = status === "sent";
    return (
      <div
        ref={stepRef}
        className="flex flex-col items-center gap-5 text-center"
      >
        <span className="flex items-center justify-center rounded-full size-16 bg-black text-gold">
          <Icon
            icon={sent ? "lucide:check" : "lucide:send"}
            className="size-7"
          />
        </span>
        <h3 className="text-[28px] md:text-[34px] leading-tight">
          {sent ? `Thanks, ${answers.name.trim()}!` : "Almost there"}
        </h3>
        <p className="text-[15px] md:text-[17px] text-black/70 max-w-sm">
          {sent
            ? "We'll message you on WhatsApp within 1 hour with your proposal."
            : "We couldn't send the form from here. Send your answers on WhatsApp instead. Nothing is lost."}
        </p>
        <div className="flex flex-col w-full gap-3 sm:w-auto">
          <CtaButton
            variant="whatsapp"
            icon="ic:baseline-whatsapp"
            href={whatsappLink(summaryMessage(answers))}
            target="_blank"
            rel="noopener"
            onClick={() =>
              track("whatsapp_click", { location: `${location}-${status}` })
            }
          >
            {sent ? "Can't wait? Chat now" : "Send on WhatsApp"}
          </CtaButton>
          {sent && onDone && (
            <CtaButton variant="outline" icon={null} onClick={onDone}>
              Keep browsing
            </CtaButton>
          )}
        </div>
      </div>
    );
  }

  const current = leadFormSteps[step];
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div className="h-1 overflow-hidden rounded-full bg-black/10">
          <div
            className="h-full transition-all duration-500 bg-gold"
            style={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[12px] md:text-[13px] uppercase tracking-[0.2em] text-black/60">
          <span>
            Step {step + 1} / {TOTAL_STEPS}
          </span>
          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="flex items-center gap-1 uppercase cursor-pointer hover:text-black"
            >
              <Icon icon="lucide:arrow-left" className="size-4" /> Back
            </button>
          )}
        </div>
      </div>

      <div ref={stepRef}>
        {current ? (
          <fieldset className="flex flex-col gap-5">
            <legend className="mb-5 text-[26px] md:text-[32px] leading-tight">
              {current.question}
            </legend>
            <div className="flex flex-col gap-2">
              {current.options.map((option) => {
                const selected = answers[current.key] === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => choose(current.key, option)}
                    aria-pressed={selected}
                    className={`flex items-center justify-between w-full px-5 py-4 text-left text-[15px] md:text-[17px] border-2 rounded-2xl cursor-pointer transition-colors duration-200 ${
                      selected
                        ? "bg-black text-white border-black"
                        : "border-black/15 hover:border-black"
                    }`}
                  >
                    {option}
                    <Icon
                      icon="lucide:arrow-right"
                      className="size-4 opacity-60"
                    />
                  </button>
                );
              })}
            </div>
          </fieldset>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
            noValidate
          >
            <h3 className="mb-1 text-[26px] md:text-[32px] leading-tight">
              Where should we send your proposal?
            </h3>
            <input
              type="text"
              name="bot-field"
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />
            <label className="flex flex-col gap-1 text-[12px] md:text-[13px] uppercase tracking-[0.15em] text-black/60">
              Your name
              <input
                id={`lead-name-${location}`}
                type="text"
                autoComplete="name"
                value={answers.name || ""}
                onChange={(e) => update("name", e.target.value)}
                className="px-5 py-4 text-[16px] md:text-[17px] normal-case tracking-normal text-black bg-white/70 border-2 border-black/15 rounded-2xl outline-none focus:border-black"
              />
            </label>
            <label className="flex flex-col gap-1 text-[12px] md:text-[13px] uppercase tracking-[0.15em] text-black/60">
              WhatsApp number
              <input
                id={`lead-whatsapp-${location}`}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+212 6 ..."
                value={answers.whatsapp || ""}
                onChange={(e) => update("whatsapp", e.target.value)}
                className="px-5 py-4 text-[16px] md:text-[17px] normal-case tracking-normal text-black bg-white/70 border-2 border-black/15 rounded-2xl outline-none focus:border-black"
              />
            </label>
            {error && (
              <p role="alert" className="text-[14px] text-red-700">
                {error}
              </p>
            )}
            <CtaButton
              type="submit"
              disabled={status === "sending"}
              className="w-full mt-2 disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Get my free proposal"}
            </CtaButton>
            <p className="text-center text-[13px] text-black/50">
              No spam. We reply within 1 hour.
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default LeadForm;
