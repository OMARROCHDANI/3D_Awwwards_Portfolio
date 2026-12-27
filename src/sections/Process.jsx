import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import {
  SectionCta,
  StartProjectLink,
  WhatsappLink,
} from "../components/CtaLink";
import { processSteps } from "../constants";

const Process = () => {
  const text = `Four simple steps from
your first message to a website
that works for your business.`;
  const stepsRef = useRef(null);

  useGSAP(() => {
    gsap.from(stepsRef.current.children, {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "circ.out",
      scrollTrigger: { trigger: stepsRef.current, start: "top 80%" },
    });
  }, []);

  return (
    <section id="process" className="flex flex-col pb-20">
      <AnimatedHeaderSection
        subTitle={"Simple, clear, on time"}
        title={"Process"}
        text={text}
        textColor={"text-black"}
        withScrollTrigger={true}
      />
      <div
        ref={stepsRef}
        className="grid gap-12 px-10 font-light md:grid-cols-2 lg:grid-cols-4"
      >
        {processSteps.map((step, index) => (
          <div key={step.title} className="flex flex-col gap-4">
            <p className="text-sm tracking-[0.2rem] md:tracking-[0.3rem] uppercase text-black/60">
              0{index + 1} · {step.time}
            </p>
            <div className="w-full h-0.5 bg-black/80" />
            <h2 className="text-3xl uppercase lg:text-4xl">{step.title}</h2>
            <p className="text-xl leading-relaxed tracking-wide text-black/60 text-pretty">
              {step.description}
            </p>
          </div>
        ))}
      </div>
      <SectionCta lead="Step 1 is free:" className="pt-16">
        <StartProjectLink>Book your call</StartProjectLink>
        <WhatsappLink strong={false} location="process">
          Or WhatsApp
        </WhatsappLink>
      </SectionCta>
    </section>
  );
};

export default Process;
