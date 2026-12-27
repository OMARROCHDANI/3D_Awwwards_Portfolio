import { Icon } from "@iconify/react/dist/iconify.js";
import gsap from "gsap";
import { useRef } from "react";

const variants = {
  dark: "bg-black text-white hover:bg-DarkLava",
  light: "bg-primary text-black hover:bg-white",
  gold: "bg-gold text-black hover:bg-white",
  outline: "border-2 border-current hover:bg-black hover:text-white",
  whatsapp: "bg-[#1f9d55] text-white hover:bg-[#17864a]",
};

// Pill button that leans toward the cursor on devices with a mouse.
const CtaButton = ({
  children,
  href,
  onClick,
  variant = "dark",
  icon = "lucide:arrow-up-right",
  className = "",
  ...rest
}) => {
  const ref = useRef(null);
  const handleMove = (e) => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    gsap.to(ref.current, {
      x: (e.clientX - rect.left - rect.width / 2) * 0.25,
      y: (e.clientY - rect.top - rect.height / 2) * 0.35,
      duration: 0.4,
      ease: "power3.out",
    });
  };

  const handleLeave = () => {
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: "elastic.out(1, 0.4)",
    });
  };

  const Tag = href ? "a" : "button";
  return (
    <Tag
      ref={ref}
      href={href}
      type={href ? undefined : "button"}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-[14px] md:text-[16px] uppercase tracking-wider cursor-pointer transition-colors duration-300 ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
      {icon && <Icon icon={icon} className="size-5 shrink-0" />}
    </Tag>
  );
};

export default CtaButton;
