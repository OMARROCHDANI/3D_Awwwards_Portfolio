import { useRef } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { openProjectPanel } from "../lib/projectPanel";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { packages } from "../constants";
import { SectionCta, WhatsappLink } from "../components/CtaLink";

const Packages = () => {
  const text = `Clear packages, clear timelines.
Pick a starting point and we shape
the rest around your business.`;
  const cardsRef = useRef(null);

  useGSAP(() => {
    gsap.from(cardsRef.current.children, {
      y: 150,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "circ.out",
      scrollTrigger: {
        trigger: cardsRef.current,
        start: "top 80%",
      },
    });
  }, []);

  const choose = (project) => openProjectPanel(project);

  return (
    <section id="packages" className="pb-20 bg-black rounded-4xl">
      <AnimatedHeaderSection
        subTitle={"Choose your starting point"}
        title={"Packages"}
        text={text}
        textColor={"text-white"}
        withScrollTrigger={true}
      />
      <p className="px-10 pb-8 text-sm tracking-[0.2rem] md:tracking-[0.3rem] uppercase text-gold">
        Launch offer · First 10 clients
      </p>
      <div
        ref={cardsRef}
        className="grid gap-6 px-10 font-light lg:grid-cols-3"
      >
        {packages.map((pkg, index) => {
          const featured = pkg.featured;
          return (
            <article
              key={pkg.name}
              role="button"
              tabIndex={0}
              aria-label={`Choose ${pkg.name}`}
              onClick={() => choose(pkg.project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  choose(pkg.project);
                }
              }}
              className={`group flex flex-col justify-between gap-12 p-8 md:p-10 rounded-3xl border cursor-pointer outline-none transition-colors duration-500 focus-visible:border-gold ${
                featured
                  ? "bg-primary text-black border-primary"
                  : "text-white border-white/30 hover:border-white"
              }`}
            >
              <div className="flex flex-col gap-6">
                <div
                  className={`flex flex-wrap items-center justify-between gap-2 text-sm tracking-[0.2rem] md:tracking-[0.3rem] uppercase ${
                    featured ? "text-black/60" : "text-white/60"
                  }`}
                >
                  <span>
                    0{index + 1} · {pkg.timeline}
                  </span>
                  {featured && <span className="text-gold">Most chosen</span>}
                </div>
                <h2 className="text-4xl uppercase lg:text-5xl">{pkg.name}</h2>
                <p
                  className={`text-xl leading-relaxed tracking-wide text-pretty ${
                    featured ? "text-black/60" : "text-white/60"
                  }`}
                >
                  {pkg.description}
                </p>
                <div className="flex flex-col text-2xl">
                  {pkg.items.map((item) => (
                    <div key={item}>
                      <div
                        className={`w-full h-px my-3 ${featured ? "bg-black/20" : "bg-white/30"}`}
                      />
                      <p>{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div>
                  <p
                    className={`text-sm tracking-[0.3rem] uppercase ${
                      featured ? "text-black/60" : "text-white/60"
                    }`}
                  >
                    Starting from
                  </p>
                  <p className="mt-2 text-4xl uppercase whitespace-nowrap md:text-5xl">
                    {pkg.price} <span className="text-gold">MAD</span>
                  </p>
                </div>
                <span
                  className={`flex items-center justify-between w-full pb-2 text-2xl uppercase border-b-2 transition-all duration-300 group-hover:text-gold group-hover:border-gold ${
                    featured ? "border-black" : "border-white"
                  }`}
                >
                  Choose
                  <Icon
                    icon="lucide:arrow-up-right"
                    className="transition-transform duration-300 size-6 group-hover:rotate-45"
                  />
                </span>
              </div>
            </article>
          );
        })}
      </div>
      <SectionCta lead="Not sure which one?" tone="light" className="pt-16">
        <WhatsappLink
          tone="light"
          location="packages"
          message="Hi Tamkeen, which package is right for my business?"
        >
          Ask us on WhatsApp
        </WhatsappLink>
      </SectionCta>
    </section>
  );
};

export default Packages;
