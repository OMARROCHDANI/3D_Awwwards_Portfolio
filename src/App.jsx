import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import ServiceSummary from "./sections/ServiceSummary";
import Services from "./sections/Services";
import Process from "./sections/Process";
import About from "./sections/About";
import Works from "./sections/Works";
import Testimonials from "./sections/Testimonials";
import Faq from "./sections/Faq";
import ContactSummary from "./sections/ContactSummary";
import Contact from "./sections/Contact";
import LeadFormProvider from "./components/LeadFormProvider";
import StickyCta from "./components/StickyCta";
import { ReactLenis } from "lenis/react";

const App = () => {
  return (
    <ReactLenis root className="relative w-screen min-h-screen overflow-x-auto">
      <LeadFormProvider>
        <Navbar />
        <Hero />
        <ServiceSummary />
        <Works />
        <Services />
        <Process />
        <About />
        <Testimonials />
        <Faq />
        <ContactSummary />
        <Contact />
        <StickyCta />
      </LeadFormProvider>
    </ReactLenis>
  );
};

export default App;
