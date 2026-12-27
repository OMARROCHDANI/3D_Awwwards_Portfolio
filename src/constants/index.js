// index.js
// All page copy lives here so it can be edited without touching components.

export const contact = {
  email: "tamkeenwebagency@gmail.com",
  phone: "+212785628859",
  phoneDisplay: "+212 7 85 62 88 59",
  whatsapp: "212785628859",
};

// Short promises shown under the hero buttons. Keep them true.
export const trustPoints = [
  "Replies within 1 hour",
  "Live in 14 days",
  "Unlimited design revisions",
];

// The "Get my free proposal" form. The last step (name + WhatsApp) is built in.
export const leadFormSteps = [
  {
    key: "need",
    question: "What do you need?",
    options: [
      "A landing page",
      "A full business website",
      "A redesign of my website",
      "Not sure yet",
    ],
  },
  {
    key: "business",
    question: "What type of business?",
    options: [
      "Restaurant or café",
      "Clinic or health",
      "Local service",
      "Shop or e-commerce",
      "Real estate",
      "Other",
    ],
  },
  {
    key: "budget",
    question: "What budget do you have in mind?",
    options: [
      "Under 5,000 MAD",
      "5,000 – 15,000 MAD",
      "15,000 MAD +",
      "Not sure yet",
    ],
  },
];

// `price` is shown as "From X MAD". Leave it null to show "Free proposal" instead.
// `need` must match one of the "need" options above; it pre-selects the form.
export const packages = [
  {
    id: "landing",
    name: "Landing Page",
    need: "A landing page",
    price: null,
    tagline:
      "One focused page built to turn visitors from your ads or Google into calls and messages.",
    timeline: "7–10 days",
    features: [
      "One high-converting page",
      "Mobile-first and fast",
      "WhatsApp button and contact form",
    ],
  },
  {
    id: "business",
    name: "Business Website",
    need: "A full business website",
    price: null,
    featured: true,
    tagline:
      "A complete website that presents your business with authority and brings in clients every month.",
    timeline: "14–21 days",
    features: [
      "Up to 6 pages",
      "Custom design and motion",
      "Basic SEO setup",
    ],
  },
  {
    id: "premium",
    name: "Premium 3D Experience",
    need: "A full business website",
    price: null,
    tagline:
      "An award-level experience with 3D, motion and a brand direction that sets you apart.",
    timeline: "4–6 weeks",
    features: [
      "3D / WebGL and GSAP animation",
      "Brand direction",
      "Interactive storytelling",
    ],
  },
];

export const guarantee =
  "Unlimited revisions on the design until you are happy. You only move to development once you love it.";

export const processSteps = [
  {
    title: "Free call & proposal",
    days: "Day 1",
    description:
      "We learn about your business and goals, then send you a clear proposal with price and timeline.",
  },
  {
    title: "Design",
    days: "Days 2–6",
    description:
      "You see your new website before any code is written, and we refine it with you until it is right.",
  },
  {
    title: "Build",
    days: "Days 7–12",
    description:
      "We develop a fast, mobile-first website with smooth motion and every detail tested.",
  },
  {
    title: "Launch & training",
    days: "Days 13–14",
    description:
      "We put it online, connect your domain, and show you how to update it yourself.",
  },
];

export const faqs = [
  {
    question: "How much does a website cost?",
    answer:
      "It depends on the number of pages and features. Fill in the short form and we send you a free proposal with an exact price, usually within the same day.",
  },
  {
    question: "How long does it take?",
    answer:
      "A landing page takes 7 to 10 days and a business website 14 to 21 days. Premium 3D experiences take 4 to 6 weeks.",
  },
  {
    question: "How does payment work?",
    answer:
      "Half to start the project and half at launch. You never pay the full amount before seeing your design.",
  },
  {
    question: "What if I don't like the design?",
    answer:
      "We revise it with you until you are happy. Development only starts once you approve the design.",
  },
  {
    question: "Do you handle the domain and hosting?",
    answer:
      "Yes. We can set up your domain, hosting and professional email, or work with the ones you already have.",
  },
  {
    question: "Can I update the website myself?",
    answer:
      "Yes. At launch we show you how to change text and images, and we stay available if you need help later.",
  },
];

// Real client quotes only. Each item: { quote, name, business, image }.
// The section stays hidden while this list is empty.
export const testimonials = [];

export const projects = [
  {
    id: 2,
    name: "BihFih Électroménager",
    category: "client",
    industry: "Appliance repair",
    summary:
      "A landing page for an appliance repair service, built to turn local search visitors into phone calls.",
    href: "https://bihfih-electromenager.com/",
    image: "/assets/projects/Appliance_repair.webp",
    bgImage: "/assets/backgrounds/curtains.webp",
    frameworks: [
      { id: 1, name: "React" },
      { id: 2, name: "GSAP" },
      { id: 3, name: "Tailwind CSS" },
    ],
  },
  {
    id: 1,
    name: "Tamkeen 3D Portfolio",
    category: "client",
    industry: "Agency website",
    summary:
      "Our own website, with a 3D planet and scroll-triggered animation. Recognized with a Mobile Excellence Award on Awwwards.",
    href: "https://tamkeenweb.netlify.app/",
    image: "/assets/projects/3d_Awwards.webp",
    bgImage: "/assets/backgrounds/blanket.webp",
    frameworks: [
      { id: 1, name: "React" },
      { id: 2, name: "Three.js" },
      { id: 3, name: "GSAP" },
      { id: 4, name: "Tailwind CSS" },
    ],
  },
  {
    id: 3,
    name: "Luxury Watch Landing Page",
    category: "concept",
    industry: "Luxury retail",
    summary:
      "A cinematic landing experience with premium animation sequencing and high visual impact.",
    href: "https://tamkeennoir.netlify.app/",
    image: "/assets/projects/Watch_concept.webp",
    bgImage: "/assets/backgrounds/map.webp",
    frameworks: [
      { id: 1, name: "Vanilla JS" },
      { id: 2, name: "CSS" },
      { id: 3, name: "GSAP" },
    ],
  },
  {
    id: 4,
    name: "Aston Martin Vantage UI",
    category: "concept",
    industry: "Automotive",
    summary:
      "A Figma prototype of an automotive hero section with a custom design system and a color switcher between three finishes.",
    href: "https://www.instagram.com/p/DXr4saTDNd-/",
    image: "/assets/projects/Aston_Martin.webp",
    bgImage: "/assets/backgrounds/poster.webp",
    frameworks: [{ id: 1, name: "Figma" }],
  },
];

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/tamkeenagency/" },
  {
    name: "Whatsapp",
    href: "https://wa.me/212785628859",
  },
];
