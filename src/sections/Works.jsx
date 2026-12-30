import { Icon } from "@iconify/react/dist/iconify.js";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { projects } from "../constants";
import { SectionCta, StartProjectLink } from "../components/CtaLink";
import { t } from "../i18n";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { styleTest, deviceShots } from "../styleTest";

// /style-test only: the project on a laptop and a phone
const Devices = ({ id }) => {
  const s = deviceShots[id];
  if (!s) return null;
  return (
    <div className="st-dev pb-[4%]">
      <div className={`st-laptop ${s.mob ? "w-[80%]" : "w-[92%] mx-auto"}`}>
        <div className="scr">
          <div className="st-vp aspect-[16/10] rounded-[3px]">
            <img src={s.desk} alt="" />
          </div>
        </div>
        <div className="base" />
      </div>
      {s.mob && (
        <div className="st-phone">
          <div className="st-vp aspect-[390/844] rounded-[14%/6.6%]">
            <img src={s.mob} alt="" />
          </div>
        </div>
      )}
    </div>
  );
};

const Works = () => {
  const overlayRefs = useRef([]);
  const previewRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(null);
  const mouse = useRef({ x: 0, y: 0 });
  const moveX = useRef(null);
  const moveY = useRef(null);

  useGSAP(() => {
    moveX.current = gsap.quickTo(previewRef.current, "x", {
      duration: 1.5,
      ease: "power3.out",
    });
    moveY.current = gsap.quickTo(previewRef.current, "y", {
      duration: 2,
      ease: "power3.out",
    });

    gsap.from(".project-row", {
      y: 100,
      opacity: 0,
      delay: 0.5,
      duration: 1,
      stagger: 0.3,
      ease: "back.out",
      scrollTrigger: {
        trigger: ".project-row",
      },
    });
  }, []);

  const handleMouseEnter = (index) => {
    if (window.innerWidth < 768) return;
    setCurrentIndex(index);

    const el = overlayRefs.current[index];
    if (!el) return;

    gsap.killTweensOf(el);
    gsap.fromTo(
      el,
      {
        clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
      },
      {
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
        duration: 0.15,
        ease: "power2.out",
      },
    );

    gsap.to(previewRef.current, {
      opacity: 1,
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = (index) => {
    if (window.innerWidth < 768) return;
    setCurrentIndex(null);

    const el = overlayRefs.current[index];
    if (!el) return;

    gsap.killTweensOf(el);
    gsap.to(el, {
      clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
      duration: 0.2,
      ease: "power2.in",
    });

    gsap.to(previewRef.current, {
      opacity: 0,
      scale: 0.95,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseMove = (e) => {
    if (window.innerWidth < 768) return;
    mouse.current.x = e.clientX + 24;
    mouse.current.y = e.clientY + 24;
    moveX.current(mouse.current.x);
    moveY.current(mouse.current.y);
  };

  return (
    <section id="work" className="flex flex-col min-h-screen">
      <AnimatedHeaderSection
        subTitle={t.works.subTitle}
        title={t.works.title}
        text={t.works.text}
        textColor={"text-black"}
        withScrollTrigger={true}
      />
      <div
        className="relative flex flex-col font-light"
        onMouseMove={handleMouseMove}
      >
        {projects.map((project, index) => (
          <div
            key={project.id}
            className="project-row relative flex flex-col gap-1 py-5 cursor-pointer group md:gap-0 outline-none focus-visible:bg-black/5"
            role="link"
            tabIndex={0}
            onClick={() => project.href && window.open(project.href, "_blank", "noopener")}
            onKeyDown={(e) =>
              e.key === "Enter" && project.href && window.open(project.href, "_blank", "noopener")
            }
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={() => handleMouseLeave(index)}
          >
            {/* overlay */}
            <div
              ref={(el) => {
                overlayRefs.current[index] = el;
              }}
              className="absolute inset-0 hidden md:block duration-200 bg-black -z-10 clip-path"
            />

            {/* title */}
            <div className="flex justify-between px-10 text-black transition-all duration-500 md:group-hover:px-12 md:group-hover:text-white">
              <h2 className="lg:text-[32px] text-[26px] leading-none">
                {t.works.names[project.id] ?? project.name}
              </h2>
              <Icon icon="lucide:arrow-up-right" className="md:size-6 size-5" />
            </div>
            {/* divider */}
            <div className="w-full h-0.5 bg-black/80" />
            {/* framework */}
            <div className="flex px-10 text-xs leading-loose uppercase transition-all duration-500 md:text-sm gap-x-5 md:group-hover:px-12">
              {project.frameworks.map((framework) => (
                <p
                  key={framework.id}
                  className="text-black transition-colors duration-500 md:group-hover:text-white"
                >
                  {framework.name}
                </p>
              ))}
            </div>
            {/* mobile preview image */}
            {styleTest ? (
              <div className="px-10 pt-6 md:hidden">
                <Devices id={project.id} />
              </div>
            ) : (
            <div className="relative flex items-center justify-center px-10 md:hidden h-[400px]">
              <img
                src={project.bgImage}
                alt=""
                className="object-cover w-full h-full rounded-md brightness-50"
              />
              <img
                src={project.image}
                alt={t.works.names[project.id] ?? project.name}
                className="absolute bg-center px-14 rounded-xl"
              />
            </div>
            )}
          </div>
        ))}
        {/* desktop Flaoting preview image */}
        <div
          ref={previewRef}
          className={`fixed -top-2/6 left-0 z-50 pointer-events-none w-[960px] md:block hidden opacity-0 ${
            styleTest ? "" : "overflow-hidden border-8 border-black"
          }`}
        >
          {currentIndex !== null && styleTest && (
            <Devices id={projects[currentIndex].id} />
          )}
          {currentIndex !== null && !styleTest && (
            <img
              src={projects[currentIndex].image}
              alt=""
              className="object-cover w-full h-full"
            />
          )}
        </div>
      </div>
      <SectionCta lead={t.works.lead} className="pt-16 pb-10">
        <StartProjectLink />
      </SectionCta>
    </section>
  );
};

export default Works;
