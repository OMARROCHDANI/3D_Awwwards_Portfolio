import { useRef } from "react";
import Marquee from "../components/Marquee";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { openProjectPanel } from "../lib/projectPanel";
import { t } from "../i18n";

const ContactSummary = () => {
  const containerRef = useRef(null);
  const items = t.contactSummary.values;
  const items2 = Array(5).fill(t.contactSummary.marquee);
  const q = t.contactSummary.quote;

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
          {q.start} <br />
          <span className="font-normal">{q.bold}</span> {q.and}{" "}
          <span className="italic">{q.italic}</span> <br />
          {q.end && `${q.end} `}
          <span className="transition-colors duration-500 text-gold group-hover:text-black">
            {q.gold}
          </span>{" "}
          {q.close ?? "“"}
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
