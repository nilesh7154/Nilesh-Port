import { useEffect } from "react";
import ReactGA from "react-ga4";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Credentials from "./components/Credentials";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { ScrollProgress } from "./components/MotionPrimitives";

export default function App() {
  useEffect(() => {
    const trackingId = import.meta.env.VITE_GA_ID;
    if (trackingId) {
      ReactGA.initialize(trackingId);
      ReactGA.send("pageview");
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-gray-950 min-h-screen">
        <ScrollProgress />
        <Navbar />
        <main className="md:ml-64 mt-0">
          <Hero />
          <About />
          <Education />
          <Skills />
          <Credentials />
          <Projects />
          <Contact />
          <Footer />
        </main>
      </div>
    </MotionConfig>
  );
}
