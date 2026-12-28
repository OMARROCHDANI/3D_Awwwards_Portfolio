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
  const listRef = useRef(null);
  const fillRef = useRef(null);

  useGSAP(() => {
    // The line on the left fills as you scroll through the steps
    gsap.fromTo(
      fillRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: listRef.current,
          start: "top 60%",
          end: "bottom 60%",
          scrub: true,
        },
      },
    );

    gsap.utils.toArray(".process-step", listRef.current).forEach((step) => {
      // Each step goes from faded to full black when it is reached...
      gsap.fromTo(
        step.querySelector(".process-content"),
        { opacity: 0.2 },
        {
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: step,
            start: "top 75%",
            end: "top 50%",
            scrub: true,
          },
        },
      );
      // ...and its number turns gold while it is the current one
      const number = step.querySelector(".process-number");
      gsap.to(number, {
        scrollTrigger: {
          trigger: step,
          start: "top 60%",
          end: "bottom 60%",
          onToggle: (self) =>
            gsap.to(number, {
              color: self.isActive ? "#cfa355" : "rgba(0, 0, 0, 0.3)",
              duration: 0.4,
            }),
        },
      });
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
      <div ref={listRef} className="relative font-light">
        {/* progress line: grey track, black fill driven by scroll */}
        <div className="absolute top-0 bottom-0 w-0.5 left-4 bg-black/10">
          <div
            ref={fillRef}
            className="w-full h-full origin-top scale-y-0 bg-black"
          />
        </div>
        {processSteps.map((step, index) => (
          <div key={step.title} className="process-step">
            <div className="grid grid-cols-[auto_1fr] gap-x-12 px-10 py-8 process-content">
              <span className="pt-2 text-lg process-number text-black/30">
                0{index + 1}
              </span>
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <h2 className="text-4xl lg:text-5xl">{step.title}</h2>
                  <p className="text-xs leading-loose tracking-widest uppercase md:text-sm">
                    {step.time}
                  </p>
                </div>
                <p className="max-w-4xl text-xl leading-relaxed tracking-widest lg:text-2xl text-black/60 text-pretty">
                  {step.description}
                </p>
              </div>
            </div>
            {index < processSteps.length - 1 && (
              <div className="w-full h-px bg-black/30" />
            )}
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
