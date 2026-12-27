import { useRef } from "react";
import Marquee from "../components/Marquee";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { openProjectPanel } from "../lib/projectPanel";

const ContactSummary = () => {
  const containerRef = useRef(null);
  const items = [
    "Innovation",
    "Precision",
    "Trust",
    "Collaboration",
    "Excellence",
  ];
  const items2 = [
    "start your project",
    "start your project",
    "start your project",
    "start your project",
    "start your project",
  ];

  useGSAP(() => {
    gsap.to(containerRef.current, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
        markers: false,
      },
    });
  }, []);
  return (
    <section
      ref={containerRef}
      className="flex flex-col items-center justify-between min-h-screen gap-12 mt-16"
    >
      <Marquee items={items} />
      <button
        type="button"
        onClick={() => openProjectPanel()}
        className="overflow-hidden font-light text-center cursor-pointer contact-text-responsive group"
      >
        <p>
          “ Let’s build a <br />
          <span className="font-normal">memorable</span> &{" "}
          <span className="italic">inspiring</span> <br />
          website{" "}
          <span className="transition-colors duration-500 text-gold group-hover:text-black">
            together
          </span>{" "}
          “
        </p>
      </button>
      <button
        type="button"
        onClick={() => openProjectPanel()}
        className="w-full cursor-pointer"
      >
        <Marquee
          items={items2}
          reverse={true}
          className="text-black bg-transparent border-y-2"
          iconClassName="stroke-gold stroke-2 text-primary"
          icon="material-symbols-light:square"
        />
      </button>
    </section>
  );
};

export default ContactSummary;
