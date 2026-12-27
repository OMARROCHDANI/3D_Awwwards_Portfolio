import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import ServiceSummary from "./sections/ServiceSummary";
import Services from "./sections/Services";
import Packages from "./sections/Packages";
import About from "./sections/About";
import Works from "./sections/Works";
import Process from "./sections/Process";
import Faq from "./sections/Faq";
import ContactSummary from "./sections/ContactSummary";
import Contact from "./sections/Contact";
import ProjectPanel from "./components/ProjectPanel";
import { ReactLenis } from "lenis/react";

// Order: what we do → price → proof → how it works → details → trust → contact
const App = () => {
  return (
    <ReactLenis root className="relative w-screen min-h-screen overflow-x-auto">
      <Navbar />
      <Hero />
      <ServiceSummary />
      <Packages />
      <Works />
      <Process />
      <Services />
      <About />
      <Faq />
      <ContactSummary />
      <Contact />
      <ProjectPanel />
    </ReactLenis>
  );
};

export default App;
