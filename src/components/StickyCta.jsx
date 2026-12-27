import { Icon } from "@iconify/react/dist/iconify.js";
import { useEffect, useState } from "react";
import { useLeadForm } from "../context/leadForm";
import { track } from "../lib/tracking";
import { whatsappLink } from "../lib/whatsapp";

// Mobile bottom bar (after the hero, hidden while the contact form is on screen)
// and a floating WhatsApp button on every screen size, both shown after the hero.
const StickyCta = () => {
  const { openForm } = useLeadForm();
  const [pastHero, setPastHero] = useState(false);
  const [contactInView, setContactInView] = useState(false);

  useEffect(() => {
    const onScroll = () =>
      setPastHero(window.scrollY > window.innerHeight * 0.7);
    window.addEventListener("scroll", onScroll, { passive: true });

    const contact = document.getElementById("contact");
    const observer = new IntersectionObserver(
      ([entry]) => setContactInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    if (contact) observer.observe(contact);

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const showBar = pastHero && !contactInView;

  return (
    <>
      <div
        className={`fixed inset-x-0 bottom-0 z-40 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-black md:hidden transition-transform duration-500 ${
          showBar ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <button
          type="button"
          onClick={() => openForm("sticky-bar")}
          className="flex items-center justify-center w-full gap-2 py-4 text-[14px] tracking-wider text-black uppercase rounded-full cursor-pointer bg-gold"
        >
          Get my free proposal
          <Icon icon="lucide:arrow-up-right" className="size-5" />
        </button>
      </div>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener"
        aria-label="Chat with us on WhatsApp"
        onClick={() => track("whatsapp_click", { location: "floating" })}
        className={`fixed z-40 flex items-center justify-center rounded-full shadow-lg right-5 md:right-10 md:bottom-10 size-14 md:size-16 bg-[#1f9d55] text-white transition-all duration-500 hover:scale-110 ${
          showBar ? "bottom-24" : "bottom-5"
        } ${pastHero ? "scale-100" : "scale-0 pointer-events-none"}`}
      >
        <Icon icon="ic:baseline-whatsapp" className="size-8" />
      </a>
    </>
  );
};

export default StickyCta;
