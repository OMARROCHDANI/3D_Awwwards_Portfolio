// Which market the visitor sees: Morocco ("ma") or Qatar ("qa").
// 1. Pages under /qa (e.g. /qa, /qa/start) are always Qatar
// 2. ?market=qa or ?market=ma in the link
// 3. Visitors whose clock is set to Qatar time see Qatar
// 4. Everyone else sees Morocco
const markets = {
  ma: {
    code: "ma",
    whatsapp: "212785628859",
    phone: "+212 7 85 62 88 59",
    // for the phone field: country code shown before the number
    dial: "+212",
    phoneExample: "6 12 34 56 78",
    languages: ["fr", "en", "ar"],
  },
  qa: {
    code: "qa",
    // Qatar partner's number (digits only, with 974)
    whatsapp: "97466309263",
    phone: "+974 6630 9263",
    dial: "+974",
    phoneExample: "3312 3456",
    languages: ["ar", "en"],
  },
};

const path = window.location.pathname;
const onQatarPath = /^\/qa(\/|$)/i.test(path);

const detect = () => {
  if (onQatarPath) return "qa";
  const fromUrl = new URLSearchParams(window.location.search).get("market");
  if (fromUrl === "qa" || fromUrl === "ma") return fromUrl;
  try {
    if (Intl.DateTimeFormat().resolvedOptions().timeZone === "Asia/Qatar")
      return "qa";
  } catch {
    // no time zone info: Morocco
  }
  return "ma";
};

export const market = markets[detect()];

// The page path without the /qa prefix, e.g. "/start".
export const pagePath = (onQatarPath ? path.slice(3) : path).replace(/\/+$/, "") || "/";

// Home link that stays in the same version.
export const homePath = onQatarPath ? "/qa" : "/";
