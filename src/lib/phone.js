import { market } from "../market";

// The phone field shows the country code (+212 / +974) before the number.
// People usually type their local number ("06 12 34 56 78"): drop the first 0
// and add the code. A number typed with + or 00 is kept as it is.
export const fullPhone = (value) => {
  const raw = value.trim();
  if (/^(\+|00)/.test(raw)) return raw;
  const digits = raw.replace(/\D/g, "").replace(/^0+/, "");
  return digits ? `${market.dial} ${digits}` : "";
};

export const phoneDigits = (value) => value.replace(/\D/g, "");