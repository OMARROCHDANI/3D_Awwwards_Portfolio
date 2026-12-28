import { Icon } from "@iconify/react/dist/iconify.js";
import { useEffect, useState } from "react";
import OptionRows from "./OptionRows";
import { track } from "../lib/tracking";
import { sendLead, leadWhatsappUrl } from "../lib/leads";
import { t } from "../i18n";

const inputClass =
  "w-full text-xl normal-case bg-transparent outline-none md:text-2xl lg:text-3xl placeholder:text-white/25";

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
      <div className={fieldClassName}>
        <h2>
          {t.form.thanks} {form.name.trim()}
        </h2>
        <div className="w-full h-px my-2 bg-white/30" />
        <p className="text-xl normal-case md:text-2xl lg:text-3xl text-white/60">
          {t.form.received}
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
        <h2>{t.form.name}</h2>
        <div className="w-full h-px my-2 transition-colors duration-300 bg-white/30 group-focus-within:bg-white" />
        <input
          id={`${idPrefix}-name`}
          type="text"
          autoComplete="name"
          placeholder={t.form.namePlaceholder}
          value={form.name}
          onChange={(e) => update("name")(e.target.value)}
          className={inputClass}
        />
      </label>
      <label className={`group ${fieldClassName}`}>
        <h2>{t.form.whatsapp}</h2>
        <div className="w-full h-px my-2 transition-colors duration-300 bg-white/30 group-focus-within:bg-white" />
        <input
          id={`${idPrefix}-whatsapp`}
          type="tel"
          dir="ltr"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+212 6 .."
          value={form.whatsapp}
          onChange={(e) => update("whatsapp")(e.target.value)}
          className={`${inputClass} rtl:text-right`}
        />
      </label>
      <div className={fieldClassName}>
        <h2 className="mb-4">{t.form.project}</h2>
        <OptionRows
          options={t.form.projectOptions}
          value={form.project}
          onPick={update("project")}
        />
      </div>
      <div className={fieldClassName}>
        <h2 className="mb-4">{t.form.budget}</h2>
        <OptionRows
          options={t.form.budgetOptions}
          value={form.budget}
          onPick={update("budget")}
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
          className="flex items-center justify-between w-full py-4 uppercase transition-colors duration-300 border-t-2 border-white cursor-pointer group hover:text-gold hover:border-gold disabled:opacity-50"
        >
          {status === "sending" ? t.form.sending : t.form.send}
          <Icon
            icon="lucide:arrow-up-right"
            className="transition-transform duration-300 size-7 group-hover:rotate-45"
          />
        </button>
      </div>
    </form>
  );
};

export default ProjectForm;
