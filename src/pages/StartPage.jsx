import { useEffect, useRef } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import StepForm from "../components/StepForm";
import { WhatsappLink } from "../components/CtaLink";
import LangSwitch from "../components/LangSwitch";
import { t } from "../i18n";
import { homePath } from "../market";
import Packages from "../sections/Packages";
import Works from "../sections/Works";
import Process from "../sections/Process";
import Faq from "../sections/Faq";
import ContactSummary from "../sections/ContactSummary";
import Contact from "../sections/Contact";

// The page ads point to (/start): the form is on the first screen,
// then price, proof, process and answers. No menu, no 3D, so it loads fast.
// Business types the headline cycles through. An ad can lock one word with
// ?for=restaurant (letters, spaces, ' and - only, up to 20 characters).
const lockedWord = (() => {
  const value = new URLSearchParams(window.location.search).get("for") || "";
  const word = value.trim().replace(/[-_]+/g, " ");
  return /^[\p{L}' ]{2,20}$/u.test(word) ? word.toLowerCase() : "";
})();
const words = lockedWord ? [lockedWord] : t.start.words;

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
    if (els.length < 2) return;
    gsap.set(els, { yPercent: 110, autoAlpha: 0 });
    gsap.set(els[0], { yPercent: 0, autoAlpha: 1 });
    const loop = gsap.timeline({ repeat: -1, delay: 1.2 });
    els.forEach((el, i) => {
      const next = els[(i + 1) % els.length];
      loop
        .to(
          el,
          { yPercent: -110, autoAlpha: 0, duration: 0.6, ease: "power3.in" },
          "+=1.8",
        )
        .fromTo(
          next,
          { yPercent: 110, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.6,
            ease: "power3.out",
            // don't apply the start values now: the last step loops back to
            // the first word, which must stay visible until its turn
            immediateRender: false,
          },
          "-=0.15",
        );
    });
  }, []);

  return (
    <section
      ref={heroRef}
      id="start"
      className="flex flex-col px-5 pt-5 text-white bg-black sm:px-10 sm:pt-8 lg:min-h-screen lg:pb-16"
    >
      <header className="flex items-center justify-between gap-6 start-reveal">
        <a
          href={homePath}
          className="text-xl font-bold tracking-[-0.04em]"
          dir="ltr"
        >
          Tamkeen<span className="text-gold">.</span>
        </a>
        <div className="flex items-center gap-5 md:gap-10">
          <LangSwitch tone="light" />
          <WhatsappLink tone="light" strong={false} location="start-top">
            {t.form.whatsapp}
          </WhatsappLink>
        </div>
      </header>
      <div className="grid items-center flex-1 gap-6 pt-6 lg:gap-14 xl:gap-20 lg:pt-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="flex flex-col min-w-0 gap-2.5 lg:gap-8">
          <p className="text-xs text-white/60 sm:text-sm start-reveal">
            {t.start.subTitle}
          </p>
          <h1
            aria-label={`${t.start.headline} ${lockedWord || t.start.fallbackWord}`}
            className="text-[32px] font-bold leading-[1] tracking-[-0.045em] rtl:tracking-normal rtl:leading-[1.3] sm:text-5xl md:text-6xl xl:text-7xl text-balance start-reveal"
          >
            <span aria-hidden="true">
              {t.start.headline}{" "}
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
          <p className="text-base text-white/70 sm:text-lg md:text-2xl start-reveal">
            {t.start.price}
          </p>
          <p className="text-xs text-gold sm:text-sm start-reveal">{t.start.trust}</p>
        </div>
        {/* the form card slides up over the black hero, like an app sheet */}
        <div
          id="start-form"
          className="min-w-0 px-5 pt-5 pb-8 -mx-5 sm:-mx-10 sm:p-8 text-black bg-[#f3f2ee] rounded-t-[24px] lg:mx-0 lg:p-10 xl:p-12 lg:rounded-[32px] lg:shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] start-reveal"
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
    document.title = t.start.docTitle;
  }, []);

  return (
    <>
      <StartHero />
      {/* on computers the black hero runs into the black Packages block:
          fill its rounded top corners with black so no light corners show */}
      <div className="lg:bg-[linear-gradient(to_bottom,#000_0,#000_80px,transparent_80px)]">
        <Packages />
      </div>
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
