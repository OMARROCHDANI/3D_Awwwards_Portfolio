import { useGSAP } from "@gsap/react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import LeadForm from "../components/LeadForm";
import Marquee from "../components/Marquee";
import { contact, socials } from "../constants";
import { track } from "../lib/tracking";
import { whatsappLink } from "../lib/whatsapp";
import gsap from "gsap";

const Contact = () => {
  const text = `Great brands aren't built by chance.
Neither are great websites.`;
  const items = [
    "Empowering digital growth.",
    "Empowering digital growth.",
    "Empowering digital growth.",
    "Empowering digital growth.",
    "Empowering digital growth.",
  ];
  useGSAP(() => {
    gsap.from(".social-link", {
      y: 100,
      opacity: 0,
      delay: 0.5,
      duration: 1,
      stagger: 0.3,
      ease: "back.out",
      scrollTrigger: {
        trigger: ".social-link",
      },
    });
  }, []);
  return (
    <section
      id="contact"
      className="flex flex-col justify-between min-h-screen bg-black"
    >
      <div>
        <AnimatedHeaderSection
          subTitle={"Built Beyond Expectations"}
          title={"Contact"}
          text={text}
          textColor={"text-white"}
          withScrollTrigger={true}
        />
        <div className="flex flex-col gap-16 px-10 mb-10 lg:flex-row lg:items-start">
          <div className="w-full p-6 lg:w-1/2 md:p-10 bg-primary rounded-3xl">
            <LeadForm location="contact" />
          </div>
          <div className="flex flex-col w-full gap-10 font-light text-white uppercase lg:w-1/2 lg:text-[32px] text-[26px] leading-none">
            <div className="social-link">
              <h2>WhatsApp</h2>
              <div className="w-full h-px my-2 bg-white/30" />
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener"
                onClick={() => track("whatsapp_click", { location: "contact" })}
                className="text-xl lowercase md:text-2xl lg:text-3xl hover:text-gold transition-colors duration-200"
              >
                {contact.phoneDisplay}
              </a>
            </div>
            <div className="social-link">
              <h2>E-mail</h2>
              <div className="w-full h-px my-2 bg-white/30" />
              <a
                href={`mailto:${contact.email}`}
                className="text-xl tracking-wider lowercase break-all md:text-2xl lg:text-3xl hover:text-gold transition-colors duration-200"
              >
                {contact.email}
              </a>
            </div>
            <div className="social-link">
              <h2>Phone</h2>
              <div className="w-full h-px my-2 bg-white/30" />
              <a
                href={`tel:${contact.phone}`}
                className="text-xl lowercase md:text-2xl lg:text-3xl hover:text-gold transition-colors duration-200"
              >
                {contact.phoneDisplay}
              </a>
            </div>
            <div className="social-link">
              <h2>Social Media</h2>
              <div className="w-full h-px my-2 bg-white/30" />
              <div className="flex flex-wrap gap-2">
                {socials.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener"
                    className="text-xs leading-loose tracking-wides uppercase md:text-sm hover:text-white/80 transition-colors duration-200"
                  >
                    {"{ "}
                    {social.name}
                    {" }"}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Marquee items={items} className="text-white bg-transparent" />
    </section>
  );
};

export default Contact;
