import { useEffect } from "react";
import ReactGA from "react-ga4";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { ScrollProgress } from "./components/MotionPrimitives";

export default function App() {
  useEffect(() => {
    const trackingId = import.meta.env.VITE_GA_ID?.trim();
    if (trackingId) {
      ReactGA.initialize(trackingId);
      ReactGA.send("pageview");
    }
  }, []);

  return (
    <div className="bg-gray-950 min-h-screen text-gray-100">
      <ScrollProgress />
      <Navbar />
      <main className="md:ml-64 mt-0">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
