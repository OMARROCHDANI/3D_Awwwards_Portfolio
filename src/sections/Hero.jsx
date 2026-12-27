import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Link } from "react-scroll";
import CtaButton from "../components/CtaButton";
import { useLeadForm } from "../context/leadForm";
import { trustPoints } from "../constants";

const PlanetScene = lazy(() => import("../components/PlanetScene"));

// Skip the 3D planet where it would cost the visitor more than it gives.
const canRender3D = () => {
  const connection = navigator.connection;
  if (connection?.saveData) return false;
  if (connection && /2g|3g/.test(connection.effectiveType)) return false;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 853 });
  const { openForm } = useLeadForm();
  const contentRef = useRef(null);
  const posterRef = useRef(null);
  const [load3D, setLoad3D] = useState(false);

  // Text and buttons first; the planet starts loading once the page is idle.
  useEffect(() => {
    if (!canRender3D()) return;
    const schedule =
      window.requestIdleCallback || ((cb) => setTimeout(cb, 300));
    const start = () => schedule(() => setLoad3D(true));
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  const handlePlanetReady = useCallback(() => {
    gsap.to(posterRef.current, { autoAlpha: 0, duration: 0.6 });
  }, []);

  useGSAP(() => {
    gsap.from(contentRef.current.querySelectorAll("[data-reveal]"), {
      y: 60,
      opacity: 0,
      duration: 0.8,
      stagger: 0.08,
      ease: "power3.out",
    });
  }, []);

  return (
    <section
      id="home"
      className="relative flex flex-col justify-between min-h-svh overflow-hidden"
    >
      <div className="px-10 pt-8 md:pt-10">
        <span className="text-[18px] md:text-[22px] tracking-[0.3em] uppercase font-normal">
          Tamkeen
        </span>
      </div>

      <div
        ref={contentRef}
        className="flex flex-col gap-8 px-10 pb-10 md:gap-12"
      >
        <div className="flex flex-col gap-6 overflow-hidden">
          <p
            data-reveal
            className="text-sm font-light tracking-[0.3rem] md:tracking-[0.5rem] uppercase"
          >
            Web design studio · Morocco
          </p>
          <h1 data-reveal className="uppercase hero-text-responsive">
            Websites that <br className="hidden sm:block" />
            <span className="italic text-gold">bring you</span> clients
          </h1>
        </div>

        <div className="relative flex flex-col gap-8 pt-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="absolute inset-x-0 top-0 border-t-2" />
          <p
            data-reveal
            className="max-w-xl font-light uppercase value-text-responsive text-pretty"
          >
            Premium, fast websites for ambitious businesses. Designed, built and
            launched in 14 days.
          </p>
          <div className="flex flex-col gap-5 lg:items-end">
            <div data-reveal className="flex flex-col gap-3 sm:flex-row">
              <CtaButton onClick={() => openForm("hero")}>
                Get my free proposal
              </CtaButton>
              <Link
                to="work"
                smooth
                duration={1500}
                className="inline-flex items-center justify-center px-7 py-4 text-[14px] md:text-[16px] tracking-wider uppercase border-2 border-black rounded-full cursor-pointer transition-colors duration-300 hover:bg-black hover:text-white"
              >
                See our work
              </Link>
            </div>
            <ul
              data-reveal
              className="flex flex-wrap gap-x-5 gap-y-1 text-[12px] md:text-[13px] tracking-widest uppercase text-black/70"
            >
              {trustPoints.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <span className="inline-block rounded-full size-1.5 bg-gold" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <figure className="absolute inset-0 -z-50 w-screen h-svh max-md:opacity-35">
        <img
          ref={posterRef}
          src="/images/planet.webp"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute h-[70%] -translate-x-1/2 -translate-y-1/2 left-1/2 top-[42%] mix-blend-multiply opacity-90 [mask-image:radial-gradient(closest-side,black_75%,transparent)]"
        />
        {load3D && (
          <Suspense fallback={null}>
            <PlanetScene isMobile={isMobile} onReady={handlePlanetReady} />
          </Suspense>
        )}
      </figure>
    </section>
  );
};

export default Hero;
