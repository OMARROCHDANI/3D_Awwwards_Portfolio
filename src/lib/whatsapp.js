import { contact } from "../constants";
import { cameFromAd } from "./tracking";

export const whatsappLink = (message) => {
  const text =
    message ||
    (cameFromAd()
      ? "Hi Tamkeen, I saw your ad and I'd like a website for my business."
      : "Hi Tamkeen, I'd like a website for my business.");
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
};
