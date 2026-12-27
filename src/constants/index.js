// index.js
export const servicesData = [
  {
    title: "Strategy & Discovery",
    description:
      "Every successful project begins with a deep and deliberate understanding of your business, your audience, and the goals that truly drive your growth forward.",
    items: [
      {
        title: "Qualification",
        description: "(REST/GraphQL APIs, Microservices, Auth Systems)",
      },
      {
        title: "Discovery",
        description: "(React, Vue, TypeScript, Interactive UI/UX)",
      },
      {
        title: "Research",
        description: "(SQL/NoSQL Optimization, Scalable Structures)",
      },
    ],
  },
  {
    title: "Design & Experience",
    description:
      "Beautiful design may capture attention at first glance, but it is thoughtful, strategic design that builds lasting trust and positions your brand with authority.",
    items: [
      {
        title: "Brand Direction",
        description: "(GitHub Actions, Docker, Kubernetes)",
      },
      {
        title: "3D",
        description: "(Linux, Nginx, Load Balancing)",
      },
      {
        title: "Motion Design",
        description: "(Caching, Compression, Lighthouse 90+ Scores)",
      },
    ],
  },
  {
    title: "Development",
    description:
      "We don’t just build websites, we craft digital experiences with clear purpose, guided by insight and intention rather than assumptions or guesswork.",
    items: [
      {
        title: "Frontend",
        description: "(Refactoring, Tech Debt Cleanup)",
      },
      {
        title: "Backend",
        description: "(Vulnerability Assessments)",
      },
      {
        title: "Performance",
        description: "(SSR, Metadata, Structured Data)",
      },
    ],
  },
  {
    title: "Launch & Empowerment",
    description:
      "Nothing goes live until every detail is refined, ensuring your website is fast, reliable, and fully prepared to perform seamlessly for real users in the real world.",
    items: [
      {
        title: "Optimization",
        description: "(Single codebase for iOS/Android/Web)",
      },
      {
        title: "CMS Training",
        description: "(Offline mode, Push Notifications)",
      },
      {
        title: "Launch",
        description: "(Checkout flows, Payment Gateways, Inventory APIs)",
      },
    ],
  },
];
export const projects = [
  {
    id: 1,
    name: "3D Awwwards Portfolio",
    description:
      "My portfolio website, built with a 3D planet and innovative scroll-triggered animations. It has been recognized with a Mobile Excellence Award on Awwwards for its creative use of WebGL and GSAP scroll animations.",
    href: "https://tamkeenweb.netlify.app/",
    image: "/assets/projects/3d_Awwards.webp",
    bgImage: "/assets/backgrounds/blanket.webp",
    frameworks: [
      { id: 1, name: "React" },
      { id: 2, name: "Three.js" },
      { id: 3, name: "GSAP" },
      { id: 4, name: "Tailwind CSS" },
      { id: 5, name: "Drei" },
    ],
  },
  {
    id: 2,
    name: "Appliance Repair Service Landing Page",
    description:
      "Immersive digital portfolio with a 3D interactive planet, seamless scroll-triggered animations, and a high-end aesthetic.",
    href: "https://bihfih-electromenager.com/",
    image: "/assets/projects/Appliance_repair.webp",
    bgImage: "/assets/backgrounds/curtains.webp",
    frameworks: [
      { id: 1, name: "React" },
      { id: 2, name: "GSAP" },
      { id: 3, name: "TAILWIND CSS" },
    ],
  },
  {
    id: 3,
    name: "Luxury Watch Landing Page (Concept)",
    description:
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
    name: "Aston Martin Vantage UI concept.",
    description:
      "A Figma prototype of an automotive hero section, featuring a custom design system and an interactive color-switcher between three finishes. Used Smart Animate to prototype smooth transitions between the car image, background gradient, and accent colors",
    href: "https://www.instagram.com/p/DXr4saTDNd-/",
    image: "/assets/projects/Aston_Martin.webp",
    bgImage: "/assets/backgrounds/poster.webp",
    frameworks: [{ id: 1, name: "Figma" }],
  },
  // {
  //   id: 5,
  //   name: "Home Decor Marketplace",
  //   description:
  //     "A curated collection of designer home decor items, including furniture and artisan vases.",
  //   href: "",
  //   image: "/assets/projects/home-decor-store.jpg",
  //   bgImage: "/assets/backgrounds/table.jpg",
  //   frameworks: [
  //     { id: 1, name: "Angular" },
  //     { id: 2, name: "Firebase" },
  //     { id: 3, name: "GraphQL" },
  //     { id: 4, name: "Material UI" },
  //   ],
  // },
  // {
  //   id: 6,
  //   name: "Digital Game Store",
  //   description:
  //     "A gaming platform featuring discounted titles, top sellers, and genre-based browsing.",
  //   href: "",
  //   image: "/assets/projects/game-store.jpg",
  //   bgImage: "/assets/backgrounds/curtains.webp",
  //   frameworks: [
  //     { id: 1, name: "Svelte" },
  //     { id: 2, name: "Node.js" },
  //     { id: 3, name: "MongoDB" },
  //     { id: 4, name: "Chakra UI" },
  //   ],
  // },
];
// Packages section. `project` must match one of projectOptions below:
// "Choose" pre-selects it in the contact form.
export const packages = [
  {
    name: "Landing Page",
    description:
      "One focused page that turns visitors from your ads or Google into calls and messages.",
    price: "1,500",
    timeline: "5–7 days",
    project: "Landing page",
    items: [
      "One page, up to 6 sections",
      "WhatsApp button and form",
      "Google Maps and social links",
      "Domain and hosting for 1 year",
      "1 round of changes",
    ],
  },
  {
    name: "Business Website",
    description:
      "A complete website that presents your business with authority and brings clients every month.",
    price: "3,500",
    timeline: "10–14 days",
    project: "Business website",
    featured: true,
    items: [
      "Up to 5 pages",
      "Custom design and motion",
      "2 languages",
      "Google SEO and Maps listing",
      "Domain, hosting and pro email",
      "2 rounds of changes, 30 days support",
    ],
  },
  {
    name: "Premium 3D",
    description:
      "An award-level experience with 3D and motion that sets your brand apart from everyone else.",
    price: "7,900",
    timeline: "3–4 weeks",
    project: "Premium 3D",
    items: [
      "Everything in Business, up to 8 pages",
      "3D and advanced animation",
      "Brand direction",
      "We write your texts",
      "3 rounds of changes, 60 days support",
    ],
  },
];

// Choices in the contact form
export const projectOptions = [
  "Landing page",
  "Business website",
  "Premium 3D",
  "Redesign",
  "Not sure yet",
];
export const budgetOptions = [
  "Under 2k MAD",
  "2k – 5k MAD",
  "5k MAD +",
  "Not sure yet",
];

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/tamkeenagency/" },
  {
    name: "Whatsapp",
    href: "https://wa.me/212785628859",
  },
  // { name: "LinkedIn", href: "https://www.linkedin.com/in/ali-sanati/" },
  // { name: "GitHub", href: "https://github.com/Ali-Sanati" },
];
