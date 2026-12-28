import { lazy, Suspense } from "react";
import { useMediaQuery } from "react-responsive";
import { openProjectPanel } from "../lib/projectPanel";
import { track } from "../lib/tracking";
import { Icon } from "@iconify/react/dist/iconify.js";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import LangSwitch from "../components/LangSwitch";
import { whatsappUrl } from "../lib/whatsapp";
import { t } from "../i18n";

// three.js is split into its own file so the text shows before it downloads
const PlanetScene = lazy(() => import("../components/PlanetScene"));
const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 853 });
  return (
    <section id="home" className="relative flex flex-col justify-end min-h-screen">
      <LangSwitch className="absolute z-10 top-8 left-10" />
      <AnimatedHeaderSection
        subTitle={t.hero.subTitle}
        title={"Tamkeen"}
        text={t.hero.text}
        textColor={"text-black"}
        isPageTitle
      >
        <div className="flex flex-wrap items-center justify-end mt-8 gap-x-10 gap-y-4">
          <button
            type="button"
            onClick={() => openProjectPanel()}
            className="inline-flex items-center gap-2 font-normal uppercase whitespace-nowrap transition-all duration-300 border-b-2 border-black cursor-pointer text-lg sm:text-2xl md:text-[20px] lg:text-[24px] hover:gap-4"
          >
            {t.cta.start}
            <Icon icon="lucide:arrow-up-right" className="size-5" />
          </button>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener"
            onClick={() => track("whatsapp_click", { location: "hero" })}
            className="inline-flex items-center gap-2 font-light uppercase whitespace-nowrap transition-all duration-300 border-b border-black/40 text-lg sm:text-2xl md:text-[20px] lg:text-[24px] hover:gap-4 hover:border-black"
          >
            {t.hero.whatsapp}
            <Icon icon="lucide:arrow-up-right" className="size-5" />
          </a>
        </div>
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
