import { t } from "../i18n";

export const WHATSAPP_NUMBER = "212785628859";

export const whatsappUrl = (text = t.whatsappDefault) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
