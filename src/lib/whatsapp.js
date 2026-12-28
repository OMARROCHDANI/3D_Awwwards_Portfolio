import { t } from "../i18n";
import { market } from "../market";

// Morocco or Qatar number, see src/market/index.js
export const WHATSAPP_NUMBER = market.whatsapp;

export const whatsappUrl = (text = t.whatsappDefault) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
