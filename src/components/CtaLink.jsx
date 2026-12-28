import { Icon } from "@iconify/react/dist/iconify.js";
import { openProjectPanel } from "../lib/projectPanel";
import { track } from "../lib/tracking";
import { whatsappUrl } from "../lib/whatsapp";
import { t } from "../i18n";

const size = "text-lg sm:text-2xl md:text-[20px] lg:text-[24px]";

// Underlined text link with an arrow, same as the hero buttons.
// `tone`: "dark" on light sections, "light" on black sections.
// `strong`: thick underline for the main action, thin for the second one.
export const CtaLink = ({
  children,
  tone = "dark",
  strong = true,
  href,
  onClick,
}) => {
  const line = strong
    ? `font-normal border-b-2 ${tone === "light" ? "border-white" : "border-black"}`
    : `font-light border-b ${
        tone === "light"
          ? "border-white/40 hover:border-white"
          : "border-black/40 hover:border-black"
      }`;
  const className = `inline-flex items-center gap-2 uppercase whitespace-nowrap transition-all duration-300 cursor-pointer hover:gap-4 ${size} ${line} ${
    tone === "light" ? "text-white" : "text-black"
  }`;
  const content = (
    <>
      {children}
      <Icon icon="lucide:arrow-up-right" className="size-5" />
    </>
  );
  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      onClick={onClick}
      className={className}
    >
      {content}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={className}>
      {content}
    </button>
  );
};

export const StartProjectLink = ({ children = t.cta.start, ...props }) => (
  <CtaLink onClick={() => openProjectPanel()} {...props}>
    {children}
  </CtaLink>
);

export const WhatsappLink = ({
  children = t.cta.whatsapp,
  location,
  message,
  ...props
}) => (
  <CtaLink
    href={whatsappUrl(message)}
    onClick={() => track("whatsapp_click", { location })}
    {...props}
  >
    {children}
  </CtaLink>
);

// A right-aligned row at the end of a section: a short muted question
// followed by the link(s).
export const SectionCta = ({ lead, tone = "dark", className = "", children }) => (
  <div
    className={`flex flex-wrap items-center justify-end px-10 gap-x-6 gap-y-3 ${className}`}
  >
    {lead && (
      <p
        className={`font-light uppercase ${size} ${
          tone === "light" ? "text-white/60" : "text-black/60"
        }`}
      >
        {lead}
      </p>
    )}
    {children}
  </div>
);
