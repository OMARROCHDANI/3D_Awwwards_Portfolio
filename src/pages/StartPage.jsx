import { useEffect, useRef } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import StepForm from "../components/StepForm";
import { WhatsappLink } from "../components/CtaLink";
import Packages from "../sections/Packages";
import Works from "../sections/Works";
import Process from "../sections/Process";
import Faq from "../sections/Faq";
import ContactSummary from "../sections/ContactSummary";
import Contact from "../sections/Contact";

// The page ads point to (/start): the form is on the first screen,
// then price, proof, process and answers. No menu, no 3D, so it loads fast.
// Business types the headline cycles through
const words = ["restaurant", "shop", "clinic", "business"];

const StartHero = () => {
  const heroRef = useRef(null);

  useGSAP(() => {
    gsap.from(heroRef.current.querySelectorAll(".start-reveal"), {
      y: 60,
      opacity: 0,
      duration: 1,
      stagger: 0.12,
      ease: "circ.out",
    });

    // Rotating word: the current word slides up and out, the next one
    // slides up into place, on a loop.
    const els = gsap.utils.toArray(".rotating-word", heroRef.current);
    gsap.set(els, { yPercent: 110 });
    gsap.set(els[0], { yPercent: 0 });
    const loop = gsap.timeline({ repeat: -1, delay: 1.2 });
    els.forEach((el, i) => {
      const next = els[(i + 1) % els.length];
      loop
        .to(el, { yPercent: -110, duration: 0.7, ease: "power3.inOut" }, "+=1.6")
        .fromTo(
          next,
          { yPercent: 110 },
          { yPercent: 0, duration: 0.7, ease: "power3.inOut" },
          "<",
        );
    });
  }, []);

  return (
    <section
      ref={heroRef}
      id="start"
      className="flex flex-col min-h-screen px-10 pt-8 pb-16"
    >
      <header className="flex items-center justify-between gap-6 start-reveal">
        <a
          href="/"
          className="text-sm font-light tracking-[0.5rem] uppercase"
        >
          Tamkeen
        </a>
        <WhatsappLink strong={false} location="start-top">
          WhatsApp
        </WhatsappLink>
      </header>
      <div className="grid items-center flex-1 gap-12 pt-12 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col min-w-0 gap-8">
          <p className="text-sm font-light tracking-[0.5rem] uppercase start-reveal">
            Web Design Studio · Morocco
          </p>
          <h1
            aria-label="A website that brings clients to your business"
            className="text-5xl font-light leading-[1.05] md:text-6xl xl:text-7xl text-balance start-reveal"
          >
            <span aria-hidden="true">
              A website that brings clients to your{" "}
              {/* all words share one cell, so the width never jumps */}
              <span className="inline-grid overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em] pr-[0.08em]">
                {words.map((word) => (
                  <span
                    key={word}
                    className="col-start-1 row-start-1 italic rotating-word"
                  >
                    {word}
                  </span>
                ))}
              </span>
            </span>
          </h1>
          <p className="font-light uppercase value-text-responsive start-reveal">
            From 1,500 MAD · Ready in 7 days
          </p>
          <p className="text-sm tracking-[0.2rem] md:tracking-[0.3rem] uppercase text-gold start-reveal">
            Launch offer · First 10 clients · Reply within 2 hours
          </p>
        </div>
        <div
          id="start-form"
          className="min-w-0 p-8 text-white bg-black md:p-10 rounded-3xl start-reveal"
        >
          <StepForm location="start" />
        </div>
      </div>
    </section>
  );
};

const StartContent = () => {
  const lenis = useLenis();

  // Every "Start your project" on this page scrolls back up to the form
  // instead of opening the side panel.
  useEffect(() => {
    const toForm = () =>
      lenis?.scrollTo("#start-form", { offset: -40, duration: 1.5 });
    window.addEventListener("open-project-panel", toForm);
    return () => window.removeEventListener("open-project-panel", toForm);
  }, [lenis]);

  useEffect(() => {
    document.title = "Tamkeen | A professional website for your business";
  }, []);

  return (
    <>
      <StartHero />
      <Packages />
      <Works />
      <Process />
      <Faq />
      <ContactSummary />
      <Contact />
    </>
  );
};

const StartPage = () => (
  <ReactLenis root className="relative w-screen min-h-screen overflow-x-auto">
    <StartContent />
  </ReactLenis>
);

export default StartPage;
