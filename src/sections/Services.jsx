import { useRef } from "react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import CtaButton from "../components/CtaButton";
import { guarantee, packages } from "../constants";
import { useLeadForm } from "../context/leadForm";
import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
const Services = () => {
  const text = `Clear packages, clear timelines.
Pick a starting point and we tailor the rest
to your business, Insha'Allah.`;
  const serviceRefs = useRef([]);
  const isDesktop = useMediaQuery({ minWidth: "48rem" }); //768px
  const { openForm } = useLeadForm();
  useGSAP(() => {
    serviceRefs.current.forEach((el) => {
      if (!el) return;

      gsap.from(el, {
        y: 200,
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
        },
        duration: 1,
        ease: "circ.out",
      });
    });
  }, []);
  return (
    <section id="services" className="min-h-screen bg-black rounded-t-4xl">
      <AnimatedHeaderSection
        subTitle={"Beyond the screen, Beyond expectations."}
        title={"Services"}
        text={text}
        textColor={"text-white"}
        withScrollTrigger={true}
      />
      {packages.map((pkg, index) => (
        <div
          ref={(el) => (serviceRefs.current[index] = el)}
          key={pkg.id}
          className="sticky px-10 pt-6 pb-12 text-white bg-black border-t-2 border-white/30"
          style={
            isDesktop
              ? {
                  top: `calc(10vh + ${index * 5}em)`,
                  marginBottom: `${(packages.length - index - 1) * 5}rem`,
                }
              : { top: 0 }
          }
        >
          <div className="flex flex-col justify-between gap-10 font-light lg:flex-row">
            <div className="flex flex-col gap-6 lg:max-w-3xl">
              <div className="flex flex-wrap items-center gap-4">
                <h2 className="text-4xl lg:text-5xl">{pkg.name}</h2>
                {pkg.featured && (
                  <span className="px-3 py-1 text-xs tracking-widest text-black uppercase rounded-full md:text-sm bg-gold">
                    Most chosen
                  </span>
                )}
              </div>
              <p className="text-xl leading-relaxed tracking-widest lg:text-2xl text-white/60 text-pretty">
                {pkg.tagline}
              </p>
              <div className="flex flex-col gap-2 text-2xl sm:gap-4 lg:text-3xl text-white/80">
                {pkg.features.map((feature, featureIndex) => (
                  <div key={feature}>
                    <h3 className="flex">
                      <span className="mr-12 text-lg text-white/30">
                        0{featureIndex + 1}
                      </span>
                      {feature}
                    </h3>
                    {featureIndex < pkg.features.length - 1 && (
                      <div className="w-full h-px my-2 bg-white/30" />
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-4 lg:items-end lg:text-right shrink-0">
              <p className="text-sm tracking-[0.3em] uppercase text-white/50">
                {pkg.timeline}
              </p>
              <p className="text-3xl lg:text-4xl text-gold">
                {pkg.price ? `From ${pkg.price} MAD` : "Free proposal"}
              </p>
              <CtaButton
                variant={pkg.featured ? "gold" : "light"}
                onClick={() =>
                  openForm(`package-${pkg.id}`, {
                    need: pkg.need,
                    package: pkg.name,
                  })
                }
              >
                Choose {pkg.name}
              </CtaButton>
            </div>
          </div>
        </div>
      ))}
      <div className="flex items-start gap-4 px-10 py-12 text-white border-t-2 border-white/30">
        <span className="mt-2 rounded-full shrink-0 size-3 bg-gold" />
        <p className="max-w-4xl text-2xl font-light leading-relaxed lg:text-3xl">
          <span className="text-gold">Our promise: </span>
          {guarantee}
        </p>
      </div>
    </section>
  );
};

export default Services;
