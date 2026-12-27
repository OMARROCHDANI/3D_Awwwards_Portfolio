import { Icon } from "@iconify/react/dist/iconify.js";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useLenis } from "lenis/react";
import { useEffect, useRef } from "react";
import { useMediaQuery } from "react-responsive";
import LeadForm from "./LeadForm";

// Bottom sheet on phones, centered pop-up on larger screens.
const LeadModal = ({ prefill, location, onClose }) => {
  const backdropRef = useRef(null);
  const panelRef = useRef(null);
  const lenis = useLenis();
  const isMobile = useMediaQuery({ maxWidth: 767 });

  useGSAP(() => {
    gsap.from(backdropRef.current, { opacity: 0, duration: 0.3 });
    gsap.from(
      panelRef.current,
      isMobile
        ? { yPercent: 100, duration: 0.5, ease: "power3.out" }
        : { y: 40, opacity: 0, duration: 0.4, ease: "power3.out" },
    );
  }, []);

  const close = () => {
    gsap
      .timeline({ onComplete: onClose })
      .to(
        panelRef.current,
        isMobile
          ? { yPercent: 100, duration: 0.35, ease: "power2.in" }
          : { y: 40, opacity: 0, duration: 0.25, ease: "power2.in" },
      )
      .to(backdropRef.current, { opacity: 0, duration: 0.25 }, "<");
  };

  useEffect(() => {
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    lenis?.stop();
    root.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      lenis?.start();
      root.style.overflow = previousOverflow;
    };
  }, [lenis]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Get your free proposal"
      className="fixed inset-0 z-[100] flex items-end justify-center md:items-center md:p-6"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <div
        ref={backdropRef}
        className="absolute inset-0 bg-black/60"
        onClick={close}
      />
      <div
        ref={panelRef}
        tabIndex={-1}
        data-lenis-prevent
        className="relative w-full max-h-[92vh] overflow-y-auto overscroll-contain bg-primary text-black rounded-t-3xl md:max-w-xl md:rounded-3xl px-6 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:p-10 outline-none"
      >
        <div className="w-10 h-1 mx-auto mb-5 rounded-full bg-black/20 md:hidden" />
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute flex items-center justify-center rounded-full cursor-pointer top-3 right-3 size-10 hover:bg-black/10"
        >
          <Icon icon="lucide:x" className="size-5" />
        </button>
        <LeadForm prefill={prefill} location={location} onDone={close} />
      </div>
    </div>
  );
};

export default LeadModal;
