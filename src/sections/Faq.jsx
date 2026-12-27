import { Icon } from "@iconify/react/dist/iconify.js";
import { useState } from "react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import CtaButton from "../components/CtaButton";
import { faqs } from "../constants";
import { track } from "../lib/tracking";
import { whatsappLink } from "../lib/whatsapp";

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const text = `Everything you need to know
before we start working together.`;

  return (
    <section id="faq" className="pb-20">
      <AnimatedHeaderSection
        subTitle={"Your questions, answered"}
        title={"FAQ"}
        text={text}
        textColor={"text-black"}
        withScrollTrigger={true}
      />
      <div className="flex flex-col px-10">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={faq.question} className="border-b-2 border-black/80">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${index}`}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex items-center justify-between w-full gap-6 py-6 text-left cursor-pointer lg:text-[32px] text-[24px] leading-tight font-light"
                >
                  {faq.question}
                  <Icon
                    icon="lucide:plus"
                    className={`shrink-0 size-6 transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`}
                  />
                </button>
              </h3>
              <div
                id={`faq-${index}`}
                className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <p className="max-w-4xl overflow-hidden text-xl font-light leading-relaxed md:text-2xl text-black/70">
                  <span className="block pb-8">{faq.answer}</span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex flex-col items-start justify-between gap-6 px-10 pt-16 md:flex-row md:items-center">
        <p className="font-light uppercase value-text-responsive">
          Still have a question? Ask us directly.
        </p>
        <CtaButton
          variant="whatsapp"
          icon="ic:baseline-whatsapp"
          href={whatsappLink()}
          target="_blank"
          rel="noopener"
          onClick={() => track("whatsapp_click", { location: "faq" })}
        >
          Chat on WhatsApp
        </CtaButton>
      </div>
    </section>
  );
};

export default Faq;
