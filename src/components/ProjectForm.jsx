import { Icon } from "@iconify/react/dist/iconify.js";
import { useEffect, useState } from "react";
import { projectOptions, budgetOptions } from "../constants";
import { getAttribution, track } from "../lib/tracking";

// FormSubmit.co sends each request to this inbox. After the first request,
// FormSubmit emails an activation link; click it once and emails start arriving.
const FORM_EMAIL_ENDPOINT =
  "https://formsubmit.co/ajax/tamkeenwebagency@gmail.com";

const whatsappLink = (form) =>
  `https://wa.me/212785628859?text=${encodeURIComponent(
    `Hi Tamkeen, I'm ${form.name}. Project: ${form.project || "-"}. Budget: ${form.budget || "-"}.`,
  )}`;

const Choice = ({ options, value, onChange }) => (
  <div className="flex flex-wrap gap-x-4 gap-y-2">
    {options.map((option) => (
      <button
        key={option}
        type="button"
        aria-pressed={value === option}
        onClick={() => onChange(option)}
        className={`text-sm leading-loose tracking-wider uppercase md:text-lg cursor-pointer transition-colors duration-200 ${
          value === option ? "text-white" : "text-white/40 hover:text-white/80"
        }`}
      >
        {"{ "}
        {option}
        {" }"}
      </button>
    ))}
  </div>
);

// The project request form, used in the Contact section and the slide-in panel.
// `fieldClassName` lets each place animate its own fields.
const ProjectForm = ({ idPrefix, fieldClassName = "", location }) => {
  const [form, setForm] = useState({
    name: "",
    whatsapp: "",
    project: "",
    budget: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  const update = (key) => (value) => setForm({ ...form, [key]: value });

  // Choosing a package anywhere on the page pre-selects it here
  useEffect(() => {
    const onChoose = (e) =>
      setForm((current) => ({ ...current, project: e.detail }));
    window.addEventListener("choose-project", onChoose);
    return () => window.removeEventListener("choose-project", onChoose);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError("Please write your name.");
    if (form.whatsapp.replace(/\D/g, "").length < 8)
      return setError("Please write a WhatsApp number we can reach.");
    setError("");
    setStatus("sending");
    const honeypot = e.target.elements["bot-field"].value;
    const data = { ...form, ...getAttribution() };
    try {
      // Sent two ways at once; it counts as sent if either one works.
      // 1. FormSubmit emails the request to the inbox (free).
      const email = fetch(FORM_EMAIL_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `New project request: ${form.name.trim()}`,
          _template: "table",
          _captcha: "false",
          _honey: honeypot,
          ...data,
        }),
      }).then(async (res) => {
        const json = await res.json().catch(() => ({}));
        if (!res.ok || String(json.success) !== "true")
          throw new Error("Email failed");
      });
      // 2. Netlify Forms keeps a copy in the dashboard (hidden form in index.html).
      const netlify = fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          "form-name": "project",
          "bot-field": honeypot,
          ...data,
        }).toString(),
      }).then((res) => {
        if (!res.ok) throw new Error(`Netlify returned ${res.status}`);
      });
      await Promise.any([email, netlify]);
      track("lead", { project: form.project, budget: form.budget, location });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className={fieldClassName}>
        <h2>Thank you, {form.name.trim()}</h2>
        <div className="w-full h-px my-2 bg-white/30" />
        <p className="text-xl normal-case md:text-2xl lg:text-3xl text-white/60">
          We received your request and will get back to you on WhatsApp very
          soon.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col w-full gap-10"
    >
      <input
        type="text"
        name="bot-field"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />
      <label className={`group ${fieldClassName}`}>
        <h2>Your name</h2>
        <div className="w-full h-px my-2 transition-colors duration-300 bg-white/30 group-focus-within:bg-white" />
        <input
          id={`${idPrefix}-name`}
          type="text"
          autoComplete="name"
          placeholder="write your name"
          value={form.name}
          onChange={(e) => update("name")(e.target.value)}
          className="w-full text-xl normal-case bg-transparent outline-none md:text-2xl lg:text-3xl placeholder:text-white/25 placeholder:lowercase"
        />
      </label>
      <label className={`group ${fieldClassName}`}>
        <h2>WhatsApp</h2>
        <div className="w-full h-px my-2 transition-colors duration-300 bg-white/30 group-focus-within:bg-white" />
        <input
          id={`${idPrefix}-whatsapp`}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+212 6 .."
          value={form.whatsapp}
          onChange={(e) => update("whatsapp")(e.target.value)}
          className="w-full text-xl normal-case bg-transparent outline-none md:text-2xl lg:text-3xl placeholder:text-white/25"
        />
      </label>
      <div className={fieldClassName}>
        <h2>Project</h2>
        <div className="w-full h-px my-2 bg-white/30" />
        <Choice
          options={projectOptions}
          value={form.project}
          onChange={update("project")}
        />
      </div>
      <div className={fieldClassName}>
        <h2>Budget</h2>
        <div className="w-full h-px my-2 bg-white/30" />
        <Choice
          options={budgetOptions}
          value={form.budget}
          onChange={update("budget")}
        />
      </div>
      <div className={`flex flex-col gap-4 ${fieldClassName}`}>
        {error && (
          <p
            role="alert"
            className="text-base normal-case md:text-xl text-gold"
          >
            {error}
          </p>
        )}
        {status === "error" && (
          <p className="text-base normal-case md:text-xl text-white/60">
            We couldn't send the form.{" "}
            <a
              href={whatsappLink(form)}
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
          className="flex items-center gap-3 uppercase transition-all duration-300 cursor-pointer w-fit hover:gap-6 hover:text-gold disabled:opacity-50"
        >
          {status === "sending" ? "Sending..." : "Send request"}
          <Icon icon="lucide:arrow-up-right" className="size-7" />
        </button>
      </div>
    </form>
  );
};

export default ProjectForm;
