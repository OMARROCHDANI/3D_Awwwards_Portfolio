import { useGSAP } from "@gsap/react";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useState } from "react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import Marquee from "../components/Marquee";
import { projectOptions, budgetOptions, socials } from "../constants";
import { getAttribution, track } from "../lib/tracking";
import gsap from "gsap";

const whatsappLink = (form) =>
  `https://wa.me/212785628859?text=${encodeURIComponent(
    `Hi Tamkeen, I'm ${form.name}. Project: ${form.project || "-"}. Budget: ${form.budget || "-"}.`,
  )}`;

const Choice = ({ options, value, onChange }) => (
  <div className="flex flex-wrap gap-x-4 gap-y-2">
    {options.map((option) => (
      <button
        key={option}
        type="button"
        aria-pressed={value === option}
        onClick={() => onChange(option)}
        className={`text-sm leading-loose tracking-wider uppercase md:text-lg cursor-pointer transition-colors duration-200 ${
          value === option ? "text-white" : "text-white/40 hover:text-white/80"
        }`}
      >
        {"{ "}
        {option}
        {" }"}
      </button>
    ))}
  </div>
);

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
  const [form, setForm] = useState({
    name: "",
    whatsapp: "",
    project: "",
    budget: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  const update = (key) => (value) => setForm({ ...form, [key]: value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError("Please write your name.");
    if (form.whatsapp.replace(/\D/g, "").length < 8)
      return setError("Please write a WhatsApp number we can reach.");
    setError("");
    setStatus("sending");
    try {
      // Netlify Forms: the matching hidden form is in index.html
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          "form-name": "project",
          "bot-field": e.target.elements["bot-field"].value,
          ...form,
          ...getAttribution(),
        }).toString(),
      });
      if (!res.ok) throw new Error(`Form returned ${res.status}`);
      track("lead", { project: form.project, budget: form.budget });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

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
          {status === "sent" ? (
            <div className="social-link">
              <h2>Thank you, {form.name.trim()}</h2>
              <div className="w-full h-px my-2 bg-white/30" />
              <p className="text-xl normal-case md:text-2xl lg:text-3xl text-white/60">
                We received your request and will get back to you on WhatsApp
                very soon.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col w-full gap-10"
            >
              <input
                type="text"
                name="bot-field"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />
              <label className="social-link group">
                <h2>Your name</h2>
                <div className="w-full h-px my-2 transition-colors duration-300 bg-white/30 group-focus-within:bg-white" />
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  placeholder="write your name"
                  value={form.name}
                  onChange={(e) => update("name")(e.target.value)}
                  className="w-full text-xl normal-case bg-transparent outline-none md:text-2xl lg:text-3xl placeholder:text-white/25 placeholder:lowercase"
                />
              </label>
              <label className="social-link group">
                <h2>WhatsApp</h2>
                <div className="w-full h-px my-2 transition-colors duration-300 bg-white/30 group-focus-within:bg-white" />
                <input
                  id="contact-whatsapp"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+212 6 .."
                  value={form.whatsapp}
                  onChange={(e) => update("whatsapp")(e.target.value)}
                  className="w-full text-xl normal-case bg-transparent outline-none md:text-2xl lg:text-3xl placeholder:text-white/25"
                />
              </label>
              <div className="social-link">
                <h2>Project</h2>
                <div className="w-full h-px my-2 bg-white/30" />
                <Choice
                  options={projectOptions}
                  value={form.project}
                  onChange={update("project")}
                />
              </div>
              <div className="social-link">
                <h2>Budget</h2>
                <div className="w-full h-px my-2 bg-white/30" />
                <Choice
                  options={budgetOptions}
                  value={form.budget}
                  onChange={update("budget")}
                />
              </div>
              <div className="flex flex-col gap-4 social-link">
                {error && (
                  <p
                    role="alert"
                    className="text-base normal-case md:text-xl text-gold"
                  >
                    {error}
                  </p>
                )}
                {status === "error" && (
                  <p className="text-base normal-case md:text-xl text-white/60">
                    We couldn't send the form.{" "}
                    <a
                      href={whatsappLink(form)}
                      target="_blank"
                      rel="noopener"
                      onClick={() =>
                        track("whatsapp_click", { location: "form-error" })
                      }
                      className="text-white underline underline-offset-4"
                    >
                      Send it on WhatsApp instead
                    </a>
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="flex items-center gap-3 uppercase transition-all duration-300 cursor-pointer w-fit hover:gap-6 hover:text-gold disabled:opacity-50"
                >
                  {status === "sending" ? "Sending..." : "Send request"}
                  <Icon icon="lucide:arrow-up-right" className="size-7" />
                </button>
              </div>
            </form>
          )}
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
