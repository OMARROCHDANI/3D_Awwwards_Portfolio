import { getAttribution } from "./tracking";
import { whatsappUrl } from "./whatsapp";
import { t } from "../i18n";
import { market } from "../market";

// Google Apps Script web app on the "Tamkeen Leads" sheet
// (tamkeenwebstudio@gmail.com): saves each request as a row and emails it.
const SHEET_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbzESqXm-tA0nCQCqdUeVnqYZxSrLh4kkpuV7yWMBBy9HdKjS6pmjeBoAUDkJqFtapVFNA/exec";

// Sends a project request two ways at once; resolves if either one works,
// rejects if both fail.
export const sendLead = (form, honeypot = "") => {
  const data = {
    landing_page: window.location.href,
    ...form,
    ...getAttribution(),
    market: market.code.toUpperCase(),
  };

  // 1. Google Sheet: adds a row and emails the inbox.
  const sheet = fetch(SHEET_ENDPOINT, {
    method: "POST",
    body: new URLSearchParams({ "bot-field": honeypot, ...data }),
  }).then(async (res) => {
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.ok !== true) throw new Error("Sheet failed");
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

  return Promise.any([sheet, netlify]);
};

// Fallback when sending fails: the same request, prefilled on WhatsApp.
export const leadWhatsappUrl = (form) => whatsappUrl(t.form.leadMessage(form));
