// Analytics for ad traffic. Each tool loads only when its ID is set in .env
// (see .env.example), so local development stays free of tracking.
const PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID;
const GA_ID = import.meta.env.VITE_GA4_ID;
const CLARITY_ID = import.meta.env.VITE_CLARITY_ID;

const ATTRIBUTION_KEY = "tamkeen-attribution";
const ATTRIBUTION_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "gclid",
  "ref", // partner link, e.g. /qa?ref=ali
];

// Our event names mapped to Meta's standard events, so ads can optimize for them.
const PIXEL_EVENTS = {
  lead: "Lead",
  whatsapp_click: "Contact",
  form_open: "ViewContent",
};

const loadScript = (src) => {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
};

const captureAttribution = () => {
  const params = new URLSearchParams(window.location.search);
  const found = {};
  ATTRIBUTION_PARAMS.forEach((key) => {
    if (params.get(key)) found[key] = params.get(key);
  });
  if (Object.keys(found).length === 0) return;
  found.landing_page = window.location.href;
  try {
    sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(found));
  } catch {
    // storage blocked (private mode); attribution is a nice-to-have
  }
};

export const getAttribution = () => {
  try {
    return JSON.parse(sessionStorage.getItem(ATTRIBUTION_KEY)) || {};
  } catch {
    return {};
  }
};

export const cameFromAd = () => Boolean(getAttribution().utm_source);

export const initTracking = () => {
  captureAttribution();

  if (PIXEL_ID && !window.fbq) {
    const fbq = function (...args) {
      fbq.callMethod ? fbq.callMethod(...args) : fbq.queue.push(args);
    };
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = "2.0";
    window.fbq = window._fbq = fbq;
    loadScript("https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", PIXEL_ID);
    window.fbq("track", "PageView");
  }

  if (GA_ID && !window.gtag) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
  }

  if (CLARITY_ID && !window.clarity) {
    window.clarity = function (...args) {
      (window.clarity.q = window.clarity.q || []).push(args);
    };
    loadScript(`https://www.clarity.ms/tag/${CLARITY_ID}`);
  }
};

export const track = (event, params = {}) => {
  const pixelEvent = PIXEL_EVENTS[event];
  if (window.fbq) {
    if (pixelEvent) window.fbq("track", pixelEvent, params);
    else window.fbq("trackCustom", event, params);
  }
  if (window.gtag) {
    window.gtag("event", event === "lead" ? "generate_lead" : event, params);
  }
  if (window.clarity) window.clarity("event", event);
};
