import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useLenis } from "lenis/react";
import ProjectForm from "./ProjectForm";
import { track } from "../lib/tracking";

// Same movement as the navbar menu: a black panel sliding in from the right.
const ProjectPanel = () => {
  const panelRef = useRef(null);
  const backdropRef = useRef(null);
  const tl = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const lenis = useLenis();

  useGSAP(() => {
    gsap.set(panelRef.current, { xPercent: 100 });
    gsap.set(backdropRef.current, { autoAlpha: 0 });

    tl.current = gsap
      .timeline({ paused: true })
      .to(backdropRef.current, { autoAlpha: 1, duration: 0.5 })
      .to(
        panelRef.current,
        { xPercent: 0, duration: 1, ease: "power3.out" },
        "<",
      )
      .from(
        panelRef.current.querySelectorAll(".panel-field"),
        {
          autoAlpha: 0,
          x: -20,
          stagger: 0.08,
          duration: 0.5,
          ease: "power2.out",
        },
        "<+0.3",
      );
  }, []);

  useEffect(() => {
    const open = () => {
      track("form_open");
      setIsOpen(true);
    };
    window.addEventListener("open-project-panel", open);
    return () => window.removeEventListener("open-project-panel", open);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    tl.current.play();
    lenis?.stop();
    panelRef.current.focus({ preventScroll: true });

    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      tl.current.reverse();
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, lenis]);

  return (
    <>
      <div
        ref={backdropRef}
        className="fixed inset-0 z-[60] bg-black/50"
        onClick={() => setIsOpen(false)}
      />
      <aside
        ref={panelRef}
        tabIndex={-1}
        inert={!isOpen}
        aria-label="Start your project"
        data-lenis-prevent
        className="fixed top-0 right-0 z-[60] flex flex-col w-full h-full gap-12 px-10 overflow-y-auto text-white bg-black outline-none md:w-1/2 md:border-l md:border-white/15 py-28 overscroll-contain"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={() => setIsOpen(false)}
          className="fixed flex flex-col items-center justify-center gap-1 transition-colors duration-300 border rounded-full cursor-pointer w-14 h-14 md:w-20 md:h-20 top-4 right-10 border-white/30 hover:border-white"
        >
          <span className="block w-8 h-0.5 bg-white rounded-full translate-y-[3px] rotate-45" />
          <span className="block w-8 h-0.5 bg-white rounded-full -translate-y-[3px] -rotate-45" />
        </button>

        <div className="flex flex-col gap-6 panel-field">
          <p className="text-sm font-light tracking-[0.5rem] uppercase text-white/60">
            Start your project
          </p>
          <h2 className="text-5xl uppercase md:text-6xl lg:text-8xl">
            Let's talk
          </h2>
        </div>

        <div className="font-light uppercase lg:text-[32px] text-[26px] leading-none">
          <ProjectForm
            idPrefix="panel"
            fieldClassName="panel-field"
            location="panel"
          />
        </div>

        <p className="text-sm font-light tracking-wider uppercase panel-field text-white/50 md:text-base">
          Prefer to talk?{" "}
          <a
            href="https://wa.me/212785628859?text=Hi%20Tamkeen%2C%20I%27d%20like%20a%20website%20for%20my%20business."
            target="_blank"
            rel="noopener"
            onClick={() => track("whatsapp_click", { location: "panel" })}
            className="text-white transition-colors duration-200 hover:text-gold"
          >
            {"{ Whatsapp }"}
          </a>{" "}
          <a
            href="mailto:tamkeenwebstudio@gmail.com"
            className="text-white transition-colors duration-200 hover:text-gold"
          >
            {"{ E-mail }"}
          </a>
        </p>
      </aside>
    </>
  );
};

export default ProjectPanel;
