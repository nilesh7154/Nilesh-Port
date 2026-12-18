import { useState } from "react";
import {
  FaBars,
  FaTimes,
  FaHome,
  FaUser,
  FaLaptopCode,
  FaProjectDiagram,
  FaEnvelope,
  FaGraduationCap,
  FaAward,
  FaFileDownload,
} from "react-icons/fa";
import { Link } from "react-scroll";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { PROFILE, SOCIAL_LINKS } from "../data/portfolioData";

const navItems = [
  { name: "Home", to: "home", icon: FaHome },
  { name: "About", to: "about", icon: FaUser },
  { name: "Education", to: "education", icon: FaGraduationCap },
  { name: "Skills", to: "skills", icon: FaLaptopCode },
  { name: "Projects", to: "project", icon: FaProjectDiagram },
  { name: "Certifications", to: "certifications", icon: FaAward },
  { name: "Contact", to: "contact", icon: FaEnvelope },
];

export default function Navbar() {
  const [navOpen, setNavOpen] = useState(false);

  const renderSocialIcons = (compact = false) => (
    <div className={`flex justify-center flex-wrap ${compact ? "gap-2" : "gap-2.5"} text-lg`}>
      {SOCIAL_LINKS.map((social, idx) => {
        const Icon = social.icon;
        return (
          <Motion.a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            title={`${social.label} (${social.handle})`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            whileHover={{ scale: 1.18, y: -3 }}
            whileTap={{ scale: 0.92 }}
            className={`p-2 rounded-full bg-gray-900/70 border border-gray-700/80 transition duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${social.shadow} ${social.color}`}
          >
            <Icon />
          </Motion.a>
        );
      })}
    </div>
  );

  const renderNavLinks = (isMobile = false) => (
    <nav
      className={`flex flex-col ${
        isMobile ? "space-y-5 px-6 py-6" : "items-center mt-6 space-y-3.5"
      } text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-300 select-none`}
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.name}
            to={item.to}
            smooth
            duration={500}
            offset={0}
            spy
            activeClass="text-cyan-300 font-bold scale-105"
            onClick={() => isMobile && setNavOpen(false)}
            className="flex items-center gap-3 cursor-pointer hover:text-cyan-300 transition-all duration-200 px-3 py-1 rounded-md hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            <span className="text-base text-cyan-400">
              <Icon />
            </span>
            <span>{item.name}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:fixed md:top-0 md:left-0 md:h-full md:w-64 bg-gradient-to-b from-gray-950 via-gray-900 to-black border-r border-cyan-900/40 md:shadow-2xl md:flex md:flex-col md:justify-between md:py-7 md:z-50 text-gray-200 overflow-y-auto">
        <Motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center px-5"
        >
          <img
            src="/Image/nileshp.jpg"
            alt={PROFILE.name}
            className="w-36 h-48 rounded-[80px] mx-auto border-4 border-cyan-500/40 object-cover glow-animation"
          />
          <h1 className="text-xl font-bold mt-4 text-white select-text">
            {PROFILE.shortName}
          </h1>
          <p className="text-[11px] mt-1 uppercase tracking-widest text-cyan-400 select-text">
            Java Full Stack Developer
          </p>
        </Motion.div>

        <div className="pt-4 px-3">{renderSocialIcons()}</div>

        {renderNavLinks(false)}

        <div className="px-5 pt-4">
          <Motion.a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-cyan-600 to-sky-600 hover:from-cyan-500 hover:to-sky-500 text-white text-xs font-semibold uppercase tracking-wider shadow-[0_0_20px_rgba(6,182,212,0.35)] transition"
          >
            <FaFileDownload />
            Resume PDF
          </Motion.a>
        </div>
      </aside>

      {/* Mobile Toggle Button */}
      <Motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => setNavOpen(!navOpen)}
        className="fixed top-5 right-5 z-50 text-2xl text-white bg-gradient-to-r from-cyan-600 to-sky-600 p-3 rounded-full shadow-lg shadow-cyan-500/30 focus:outline-none focus:ring-4 focus:ring-cyan-400/50 md:hidden"
        aria-label={navOpen ? "Close menu" : "Open menu"}
      >
        {navOpen ? <FaTimes /> : <FaBars />}
      </Motion.button>

      {/* Mobile Backdrop + Sidebar */}
      <AnimatePresence>
        {navOpen && (
          <>
            <Motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setNavOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            />
            <Motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className="fixed top-0 left-0 h-full w-64 bg-gray-950/95 backdrop-blur-md border-r border-cyan-800/50 text-gray-200 z-50 md:hidden shadow-2xl overflow-y-auto py-8 flex flex-col justify-between"
            >
              <div>
                <div className="text-center px-6">
                  <img
                    src="/Image/nileshp.jpg"
                    alt={PROFILE.name}
                    className="w-32 h-44 rounded-[72px] mx-auto border-4 border-cyan-500/40 object-cover glow-animation"
                  />
                  <p className="text-lg font-semibold mt-3 text-white select-text">
                    {PROFILE.shortName}
                  </p>
                  <p className="text-[11px] uppercase tracking-widest text-cyan-400">
                    Java Full Stack Developer
                  </p>
                </div>

                <div className="pt-5 px-4">{renderSocialIcons(true)}</div>

                {renderNavLinks(true)}
              </div>

              <div className="px-6 pt-2">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setNavOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-cyan-600 to-sky-600 text-white text-xs font-semibold uppercase tracking-wider shadow-lg"
                >
                  <FaFileDownload />
                  Resume PDF
                </a>
              </div>
            </Motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
