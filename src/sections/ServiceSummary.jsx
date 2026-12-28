import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { t } from "../i18n";
gsap.registerPlugin(ScrollTrigger);
const ServiceSummary = () => {
  useGSAP(() => {
    gsap.to("#title-service-1", {
      xPercent: 20,
      scrollTrigger: {
        target: "#title-service-1",
        scrub: true,
      },
    });
    gsap.to("#title-service-2", {
      xPercent: -30,
      scrollTrigger: {
        target: "#title-service-2",
        scrub: true,
      },
    });
    gsap.to("#title-service-3", {
      xPercent: 100,
      scrollTrigger: {
        target: "#title-service-3",
        scrub: true,
      },
    });
    gsap.to("#title-service-4", {
      xPercent: -100,
      scrollTrigger: {
        target: "#title-service-4",
        scrub: true,
      },
    });
  });
  return (
    <section className="mt-20 overflow-hidden font-light leading-snug text-center mb-42 contact-text-responsive">
      <div id="title-service-1">
        <p>{t.serviceSummary.line1}</p>
      </div>
      <div
        id="title-service-2"
        className="flex items-center justify-center gap-3 translate-x-16"
      >
        <p className="font-normal">{t.serviceSummary.line2[0]}</p>
        <div className="w-10 h-1 md:w-32 bg-gold" />
        <p>{t.serviceSummary.line2[1]}</p>
      </div>
      <div
        id="title-service-3"
        className="flex items-center justify-center gap-3 -translate-x-48"
      >
        <p>{t.serviceSummary.line3[0]}</p>
        <div className="w-10 h-1 md:w-32 bg-gold" />
        <p className="italic">{t.serviceSummary.line3[1]}</p>
        <div className="w-10 h-1 md:w-32 bg-gold" />
        <p>{t.serviceSummary.line3[2]}</p>
      </div>
      <div id="title-service-4" className="translate-x-48">
        <p>{t.serviceSummary.line4}</p>
      </div>
    </section>
  );
};

export default ServiceSummary;
