// Tamkeen style (Swiss text + gold dot), the same look as the Instagram kit.
// It sits on top of the original components through html.st-theme.
import "@fontsource/inter-tight/400.css";
import "@fontsource/inter-tight/500.css";
import "@fontsource/inter-tight/700.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/700.css";
import "./theme.css";

document.documentElement.classList.add("st-theme");

// Screenshots for the laptop / phone mockups in Works
const IMG = "/assets/devices";
export const deviceShots = {
  1: { desk: `${IMG}/p1-desk.webp`, mob: `${IMG}/p1-mob.webp` },
  2: { desk: `${IMG}/p2-desk.webp`, mob: `${IMG}/p2-mob.webp` },
  3: { desk: `${IMG}/p3-desk.webp`, mob: `${IMG}/p3-mob.webp` },
  4: { desk: `${IMG}/p4-desk.webp` },
  5: { desk: `${IMG}/p5-desk.webp`, mob: `${IMG}/p5-mob.webp` },
};
