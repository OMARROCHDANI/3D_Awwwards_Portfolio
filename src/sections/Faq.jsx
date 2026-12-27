import { useRef, useState } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { SectionCta, WhatsappLink } from "../components/CtaLink";
import { faqs } from "../constants";

const Faq = () => {
  const text = `Clear answers about price,
time, payment and
what happens after launch.`;
  const [open, setOpen] = useState(0);
  const listRef = useRef(null);

  useGSAP(() => {
    gsap.from(listRef.current.children, {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: "circ.out",
      scrollTrigger: { trigger: listRef.current, start: "top 80%" },
    });
  }, []);

  return (
    <section id="faq" className="flex flex-col pb-20">
      <AnimatedHeaderSection
        subTitle={"Before you ask"}
        title={"FAQ"}
        text={text}
        textColor={"text-black"}
        withScrollTrigger={true}
      />
      <div ref={listRef} className="flex flex-col font-light">
        {faqs.map((faq, index) => {
          const isOpen = open === index;
          return (
            <div key={faq.question}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : index)}
                className="flex items-center justify-between w-full gap-6 px-10 py-5 text-left cursor-pointer group"
              >
                <h2 className="lg:text-[32px] text-[26px] leading-none transition-transform duration-300 md:group-hover:translate-x-2">
                  {faq.question}
                </h2>
                <Icon
                  icon="lucide:plus"
                  className={`shrink-0 md:size-6 size-5 transition-transform duration-300 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                />
              </button>
              <div
                className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="max-w-4xl px-10 pb-6 text-xl leading-relaxed tracking-wide md:text-2xl text-black/60 text-pretty">
                    {faq.answer}
                  </p>
                </div>
              </div>
              <div className="w-full h-0.5 bg-black/80" />
            </div>
          );
        })}
      </div>
      <SectionCta lead="Other question?" className="pt-16">
        <WhatsappLink
          location="faq"
          message="Hi Tamkeen, I have a question about your websites."
        >
          Ask on WhatsApp
        </WhatsappLink>
      </SectionCta>
    </section>
  );
};

export default Faq;
