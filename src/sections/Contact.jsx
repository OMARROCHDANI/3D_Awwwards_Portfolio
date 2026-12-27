import { useGSAP } from "@gsap/react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import Marquee from "../components/Marquee";
import ProjectForm from "../components/ProjectForm";
import { socials } from "../constants";
import { track } from "../lib/tracking";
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
        <div className="grid gap-16 px-10 font-light text-white uppercase lg:grid-cols-2 lg:gap-24 lg:text-[32px] text-[26px] leading-none mb-10">
          <ProjectForm
            idPrefix="contact"
            fieldClassName="social-link"
            location="contact"
          />
          <div className="flex flex-col w-full gap-10">
            <div className="social-link">
              <h2>E-mail</h2>
              <div className="w-full h-px my-2 bg-white/30" />
              <a
                href="mailto:tamkeenwebagency@gmail.com"
                className="text-xl tracking-normal lowercase sm:tracking-wider md:text-2xl lg:text-3xl hover:text-white/80 transition-colors duration-200"
              >
                tamkeenwebagency@gmail.com
              </a>
            </div>
            <div className="social-link">
              <h2>Phone</h2>
              <div className="w-full h-px my-2 bg-white/30" />
              <a
                href="tel:+212785628859"
                className="text-xl lowercase md:text-2xl lg:text-3xl hover:text-white/80 transition-colors duration-200"
              >
                +212 7 85 62 88 59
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
                    onClick={() =>
                      social.name === "Whatsapp" &&
                      track("whatsapp_click", { location: "contact" })
                    }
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
