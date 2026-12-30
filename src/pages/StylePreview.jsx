import { useEffect, useRef, useState } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { Icon } from "@iconify/react/dist/iconify.js";
import StepForm from "../components/StepForm";
import LangSwitch from "../components/LangSwitch";
import { t, isRtl } from "../i18n";
import { market, homePath } from "../market";
import { projects } from "../constants";
import { openProjectPanel } from "../lib/projectPanel";
import { whatsappUrl } from "../lib/whatsapp";
import { track } from "../lib/tracking";

// Test page (/style-test): the site's texts in the Instagram style
// (big bold type, gold dot, grid lines, laptop + phone mockups).
// Not linked from the site and hidden from Google.

if (isRtl) {
  import("@fontsource/ibm-plex-sans-arabic/500.css");
  import("@fontsource/ibm-plex-sans-arabic/700.css");
}

const IMG = "/assets/style-test";
const shots = {
  1: { desk: `${IMG}/p1-desk.webp`, mob: `${IMG}/p1-mob.webp` },
  5: { desk: `${IMG}/p5-desk.webp`, mob: `${IMG}/p5-mob.webp` },
  2: { desk: `${IMG}/p2-desk.webp`, mob: `${IMG}/p2-mob.webp` },
  3: { desk: `${IMG}/p3-desk.webp`, mob: `${IMG}/p3-mob.webp` },
  4: { desk: `${IMG}/p4-desk.webp` },
};
// Qatar opens with the Doha concept, Morocco with the repair site
const heroProject = market.code === "qa" ? 5 : 2;
const currency = t.currency ?? "MAD";

const styles = `
.st{font-family:"Inter Tight","IBM Plex Sans Arabic",sans-serif;background:#F3F2EE;color:#0E0E0E;position:relative;min-height:100vh}
.st:before{content:"";position:fixed;inset:0;pointer-events:none;z-index:0;
 background:repeating-linear-gradient(90deg,transparent 0 calc(100%/6 - 1px),rgba(14,14,14,.06) calc(100%/6 - 1px) calc(100%/6))}
.st>*{position:relative;z-index:1}
.st-h{font-weight:700;letter-spacing:-.055em;line-height:.86}
html[lang="ar"] .st-h{line-height:1.15}
.st-bar{height:3px;background:#0E0E0E}
.st-dot{color:#C6A146}
.st-reveal{opacity:0;transform:translateY(40px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1)}
.st-reveal.in{opacity:1;transform:none}
.st-laptop .scr{background:#0c0c0c;border-radius:2.2% 2.2% 0 0/3.5% 3.5% 0 0;padding:1.8% 1.8% 2.2%}
.st-laptop .base{height:clamp(8px,1.6vw,22px);margin:0 -7%;background:linear-gradient(#d9d9d6,#a9a9a5);border-radius:0 0 16px 16px}
.st-phone{background:#0c0c0c;border-radius:18%/8.5%;padding:5%}
.st-phone .vp{border-radius:14%/6.6%}
.st-vp{overflow:hidden;background:#111}.st-vp img{display:block;width:100%;height:100%;object-fit:cover;object-position:top}
.st-shadow{filter:drop-shadow(0 30px 40px rgba(0,0,0,.2))}
.st-faq summary{list-style:none}.st-faq summary::-webkit-details-marker{display:none}
.st-faq[open] .st-plus{transform:rotate(45deg)}
`;

const Dot = () => <span className="st-dot">.</span>;

// Fades children in when they scroll into view
const useReveal = () => {
  useEffect(() => {
    const els = document.querySelectorAll(".st-reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
};

const Devices = ({ id, className = "" }) => {
  const s = shots[id];
  return (
    <div className={`relative ${className}`} dir="ltr">
      <div
        className={`st-laptop st-shadow ${s.mob ? "w-[80%]" : "w-[92%] mx-auto"}`}
      >
        <div className="scr">
          <div className="st-vp aspect-[16/10] rounded-[3px]">
            <img src={s.desk} alt="" loading="lazy" />
          </div>
        </div>
        <div className="base" />
      </div>
      {s.mob && (
        <div className="absolute bottom-[-4%] right-0 w-[25%] st-phone st-shadow">
          <div className="st-vp vp aspect-[390/844]">
            <img src={s.mob} alt="" loading="lazy" />
          </div>
        </div>
      )}
    </div>
  );
};

// "(02) Packages ........ Choose your starting point"
const SectionHead = ({ n, title, sub }) => (
  <div className="st-reveal">
    <div className="flex items-end justify-between gap-6 text-base font-medium md:text-lg">
      <span>
        ({n}) {title}
      </span>
      <span className="opacity-50 text-end">{sub}</span>
    </div>
    <div className="mt-4 st-bar" />
  </div>
);

const Btn = ({ children, onClick, href, dark = true, location }) => {
  const cls = `inline-flex items-center gap-3 px-7 py-4 text-base font-medium rounded-full transition-all duration-300 hover:gap-5 cursor-pointer ${
    dark ? "bg-[#0E0E0E] text-[#F3F2EE]" : "border-2 border-[#0E0E0E]"
  }`;
  const icon = <Icon icon="lucide:arrow-up-right" className="size-5" />;
  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className={cls}
      onClick={() => track("whatsapp_click", { location })}
    >
      {children}
      {icon}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={cls}>
      {children}
      {icon}
    </button>
  );
};

const Header = () => (
  <header className="px-[5vw] pt-6">
    <div className="flex items-center justify-between gap-6">
      <a href={homePath} aria-label="Tamkeen">
        <img src={`${IMG}/logo.png`} alt="Tamkeen" className="h-8 md:h-10" />
      </a>
      <p className="hidden text-sm font-medium leading-tight md:block">
        {t.start.subTitle}
      </p>
      <div className="flex items-center gap-5 md:gap-8">
        <LangSwitch />
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener"
          onClick={() => track("whatsapp_click", { location: "style-top" })}
          className="text-sm font-medium border-b-2 border-[#0E0E0E] pb-0.5"
        >
          WhatsApp
        </a>
      </div>
    </div>
    <div className="mt-5 st-bar" />
  </header>
);

const Hero = () => (
  <section className="px-[5vw] pt-12 pb-16 md:pt-16 grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-end">
    <div className="min-w-0">
      <h1 className="st-h text-[15vw] lg:text-[8.2vw] st-reveal">
        {t.start.headline} {t.start.fallbackWord}
        <Dot />
      </h1>
      <p className="mt-10 text-lg font-medium md:text-2xl st-reveal">
        {t.start.price}
      </p>
      <div className="flex flex-wrap gap-4 mt-8 st-reveal">
        <Btn onClick={() => openProjectPanel()}>{t.cta.start}</Btn>
        <Btn href={whatsappUrl()} dark={false} location="style-hero">
          {t.form.whatsapp}
        </Btn>
      </div>
    </div>
    <Devices id={heroProject} className="st-reveal pb-[4%]" />
  </section>
);

const Packages = () => (
  <section id="packages" className="px-[5vw] py-20">
    <SectionHead n="01" title={t.packages.title} sub={t.packages.subTitle} />
    <div className="grid gap-14 mt-14 lg:grid-cols-3 lg:gap-10">
      {t.packages.list.map((p, i) => (
        <article key={p.name} className="flex flex-col st-reveal">
          <div className="flex items-center justify-between text-sm font-medium">
            <span className="opacity-50">
              0{i + 1} · {p.timeline}
            </span>
            {p.featured && (
              <span className="px-3 py-1 text-[#0E0E0E] bg-[#C6A146] rounded-full">
                {t.packages.mostChosen}
              </span>
            )}
          </div>
          <h3 className="mt-5 st-h text-6xl xl:text-7xl">
            {p.name}
            <Dot />
          </h3>
          <p className="mt-5 text-lg font-medium leading-snug opacity-50">
            {p.description}
          </p>
          <ul className="mt-8">
            {p.items.map((item, k) => (
              <li
                key={item}
                className="grid grid-cols-[48px_1fr] py-3 border-t border-[#0E0E0E]/20 text-lg font-medium"
              >
                <span className="opacity-40">0{k + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="flex-1" />
          <div className="pt-6 mt-8 border-t-[3px] border-[#0E0E0E]">
            <p className="text-sm font-medium opacity-50">
              {t.packages.startingFrom}
            </p>
            <p className="mt-2 st-h text-7xl xl:text-8xl" dir="ltr">
              {p.price}
              <span className="ms-3 text-xl font-medium tracking-normal">
                {currency}
              </span>
            </p>
            <div className="mt-6">
              <Btn
                dark={!!p.featured}
                onClick={() => openProjectPanel(p.project)}
              >
                {t.packages.choose}
              </Btn>
            </div>
          </div>
        </article>
      ))}
    </div>
  </section>
);

const Works = () => {
  const order = market.code === "qa" ? [5, 1, 2, 3, 4] : [1, 5, 2, 3, 4];
  return (
    <section id="work" className="px-[5vw] py-20">
      <SectionHead n="02" title={t.works.title} sub={t.works.subTitle} />
      {order.map((id, i) => {
        const p = projects.find((x) => x.id === id);
        return (
          <article
            key={id}
            className="grid gap-10 py-14 border-b border-[#0E0E0E]/20 lg:grid-cols-[1fr_1.15fr] lg:items-center st-reveal"
          >
            <div className="min-w-0">
              <p className="text-sm font-medium opacity-50">
                0{i + 1}/0{order.length} ·{" "}
                {p.frameworks.map((f) => f.name).join(" · ")}
              </p>
              <h3 className="mt-5 st-h text-5xl md:text-6xl xl:text-7xl">
                {t.works.names[id].replace(/\.$/, "")}
                <Dot />
              </h3>
              <a
                href={p.href}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 mt-8 text-lg font-medium border-b-2 border-[#0E0E0E] pb-1 hover:gap-4 transition-all"
              >
                {new URL(p.href).hostname.replace("www.", "")}
                <Icon icon="lucide:arrow-up-right" className="size-5" />
              </a>
            </div>
            <Devices id={id} className="pb-[4%]" />
          </article>
        );
      })}
    </section>
  );
};

const Process = () => (
  <section id="process" className="px-[5vw] py-20">
    <SectionHead n="03" title={t.process.title} sub={t.process.subTitle} />
    <div className="grid gap-10 mt-14 md:grid-cols-2 xl:grid-cols-4">
      {t.process.steps.map((s, i) => (
        <div key={s.title} className="st-reveal">
          <p className="st-h text-8xl opacity-15">0{i + 1}</p>
          <div className="flex items-baseline justify-between gap-4 pt-5 mt-4 border-t-[3px] border-[#0E0E0E]">
            <h3 className="text-3xl font-bold tracking-tight">{s.title}</h3>
            <span className="text-sm font-medium opacity-50 whitespace-nowrap">
              {s.time}
            </span>
          </div>
          <p className="mt-4 text-lg font-medium leading-snug opacity-50">
            {s.description}
          </p>
        </div>
      ))}
    </div>
  </section>
);

const Faq = () => (
  <section id="faq" className="px-[5vw] py-20">
    <SectionHead n="04" title={t.faq.title} sub={t.faq.subTitle} />
    <div className="mt-6">
      {t.faq.list.map((q, i) => (
        <details
          key={q.question}
          className="st-faq border-b border-[#0E0E0E]/20 st-reveal"
          open={i === 0}
        >
          <summary className="grid grid-cols-[48px_1fr_auto] md:grid-cols-[90px_1fr_auto] items-center gap-4 py-7 cursor-pointer">
            <span className="text-base font-medium opacity-40">0{i + 1}</span>
            <span className="text-2xl font-bold tracking-tight md:text-4xl">
              {q.question}
            </span>
            <Icon
              icon="lucide:plus"
              className="transition-transform duration-300 size-7 st-plus"
            />
          </summary>
          <p className="pb-8 ps-[64px] md:ps-[106px] max-w-4xl text-lg md:text-xl font-medium leading-snug opacity-60">
            {q.answer}
          </p>
        </details>
      ))}
    </div>
  </section>
);

const Start = () => (
  <section id="start-form" className="px-[5vw] py-20">
    <SectionHead
      n="05"
      title={t.contact.title}
      sub={`${t.process.lead} ${t.process.book}`}
    />
    <div className="grid gap-12 mt-14 lg:grid-cols-2 lg:items-start">
      <div className="st-reveal">
        <h2 className="st-h text-[14vw] lg:text-[7vw]">
          {t.cta.start}
          <Dot />
        </h2>
        <div className="mt-12 space-y-6 text-lg font-medium">
          <div>
            <p className="text-sm opacity-50">WhatsApp</p>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener"
              dir="ltr"
              className="st-h text-4xl md:text-5xl inline-block mt-2 tracking-[-0.03em]"
            >
              {market.phone}
            </a>
          </div>
          <div>
            <p className="text-sm opacity-50">E-mail</p>
            <a
              href="mailto:contact@tamkeenstudio.com"
              className="inline-block mt-2 text-2xl font-bold md:text-3xl"
            >
              contact@tamkeenstudio.com
            </a>
          </div>
        </div>
      </div>
      <div className="p-8 text-white bg-[#0E0E0E] md:p-10 rounded-3xl st-reveal">
        <StepForm location="style-test" />
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="px-[5vw] pb-10">
    <div className="st-bar" />
    <div className="flex flex-wrap items-center justify-between gap-4 pt-5 text-sm font-medium">
      <img src={`${IMG}/logo.png`} alt="Tamkeen" className="h-7" />
      <span className="opacity-50">{t.start.subTitle}</span>
      <span className="opacity-50">© {new Date().getFullYear()} Tamkeen</span>
    </div>
  </footer>
);

const Content = () => {
  const lenis = useLenis();
  const [ready, setReady] = useState(false);
  const fontLink = useRef(null);

  useReveal();

  // Inter Tight for this test page only; hidden from search engines
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;700&display=swap";
    link.onload = () => setReady(true);
    document.head.appendChild(link);
    fontLink.current = link;
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    document.title = `${t.start.docTitle} · Style test`;
    return () => {
      link.remove();
      robots.remove();
    };
  }, []);

  // "Start your project" and "Choose" scroll to the form on this page
  useEffect(() => {
    const toForm = () =>
      lenis?.scrollTo("#start-form", { offset: -20, duration: 1.4 });
    window.addEventListener("open-project-panel", toForm);
    return () => window.removeEventListener("open-project-panel", toForm);
  }, [lenis]);

  return (
    <div className="st" data-fonts={ready ? "1" : "0"}>
      <style>{styles}</style>
      <Header />
      <Hero />
      <Packages />
      <Works />
      <Process />
      <Faq />
      <Start />
      <Footer />
    </div>
  );
};

const StylePreview = () => (
  <ReactLenis root>
    <Content />
  </ReactLenis>
);

export default StylePreview;
