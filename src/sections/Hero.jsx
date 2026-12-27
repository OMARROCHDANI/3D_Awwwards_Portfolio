import { lazy, Suspense } from "react";
import { useMediaQuery } from "react-responsive";
import { openProjectPanel } from "../lib/projectPanel";
import { Icon } from "@iconify/react/dist/iconify.js";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";

// three.js is split into its own file so the text shows before it downloads
const PlanetScene = lazy(() => import("../components/PlanetScene"));
const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 853 });
  const text = `We build websites that look amazing,
load fast and help businesses
grow Insha'Allah.`;
  return (
    <section id="home" className="flex flex-col justify-end min-h-screen">
      <AnimatedHeaderSection
        subTitle={"404 No Bugs Found"}
        title={"Tamkeen"}
        text={text}
        textColor={"text-black"}
      >
        <button
          type="button"
          onClick={() => openProjectPanel()}
          className="inline-flex items-center gap-2 mt-8 font-normal uppercase transition-all duration-300 border-b-2 border-black cursor-pointer value-text-responsive hover:gap-4"
        >
          Start your project
          <Icon icon="lucide:arrow-up-right" className="size-5" />
        </button>
      </AnimatedHeaderSection>
      <figure
        className="absolute inset-0 -z-50"
        style={{ width: "100vw", height: "100vh" }}
      >
        <Suspense fallback={null}>
          <PlanetScene isMobile={isMobile} />
        </Suspense>
      </figure>
    </section>
  );
};

export default Hero;
