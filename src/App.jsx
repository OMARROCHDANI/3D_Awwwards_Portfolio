import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import ServiceSummary from "./sections/ServiceSummary";
import Services from "./sections/Services";
import Packages from "./sections/Packages";
import About from "./sections/About";
import Works from "./sections/Works";
import ContactSummary from "./sections/ContactSummary";
import Contact from "./sections/Contact";
import ProjectPanel from "./components/ProjectPanel";
import { ReactLenis } from "lenis/react";

const App = () => {
  return (
    <ReactLenis root className="relative w-screen min-h-screen overflow-x-auto">
      <Navbar />
      <Hero />
      <ServiceSummary />
      <Services />
      <Packages />
      <About />
      <Works />
      <ContactSummary />
      <Contact />
      <ProjectPanel />
    </ReactLenis>
  );
};

export default App;
