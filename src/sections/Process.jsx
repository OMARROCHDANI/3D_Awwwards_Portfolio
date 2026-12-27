import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { processSteps } from "../constants";

const Process = () => {
  const text = `From first call to launch in two weeks.
You see and approve every step.`;
  const stepsRef = useRef(null);

  useGSAP(() => {
    gsap.from(stepsRef.current.children, {
      y: 80,
      opacity: 0,
      duration: 0.9,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: { trigger: stepsRef.current, start: "top 80%" },
    });
  }, []);

  return (
    <section id="process" className="bg-black">
      <AnimatedHeaderSection
        subTitle={"Simple, clear, on time"}
        title={"Process"}
        text={text}
        textColor={"text-white"}
        withScrollTrigger={true}
      />
      <ol
        ref={stepsRef}
        className="grid gap-px px-10 pb-20 text-white sm:grid-cols-2 lg:grid-cols-4"
      >
        {processSteps.map((step, index) => (
          <li
            key={step.title}
            className="flex flex-col gap-4 py-8 border-t-2 border-white/30 lg:pr-8"
          >
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-lg text-white/30">0{index + 1}</span>
              <span className="text-sm tracking-[0.3em] uppercase text-gold">
                {step.days}
              </span>
            </div>
            <h3 className="text-3xl font-light lg:text-4xl">{step.title}</h3>
            <p className="text-xl font-light leading-relaxed tracking-wide text-white/60 text-pretty">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Process;
