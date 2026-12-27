export const WHATSAPP_NUMBER = "212785628859";

export const whatsappUrl = (
  text = "Hi Tamkeen, I'd like a website for my business.",
) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
