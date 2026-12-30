// Data that is the same in every language. Text lives in src/i18n.
// Project names are translated in i18n (works.names, by id).
import { market } from "../market";
export const projects = [
  {
    id: 1,
    name: "3D Awwwards Portfolio",
    description:
      "My portfolio website, built with a 3D planet and innovative scroll-triggered animations. It has been recognized with a Mobile Excellence Award on Awwwards for its creative use of WebGL and GSAP scroll animations.",
    href: "https://tamkeenstudio.com/",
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
    id: 5,
    name: "The Doha Experience · Luxury Travel Agency",
    description:
      "A luxury travel landing page for Doha with a scroll-driven flight animation: the view from the plane window plays frame by frame as you scroll.",
    href: "https://dohaexperience.netlify.app/",
    image: "/assets/projects/Doha_experience.webp",
    bgImage: "/assets/backgrounds/dark-abstract.webp",
    frameworks: [
      { id: 1, name: "React" },
      { id: 2, name: "Canvas" },
      { id: 3, name: "Lenis" },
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

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/tamkeenagency/" },
  {
    name: "Whatsapp",
    href: `https://wa.me/${market.whatsapp}`,
  },
  // { name: "LinkedIn", href: "https://www.linkedin.com/in/ali-sanati/" },
  // { name: "GitHub", href: "https://github.com/Ali-Sanati" },
];
