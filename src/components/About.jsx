import {
  FaUserGraduate,
  FaCode,
  FaRocket,
  FaLightbulb,
  FaJava,
  FaBullseye,
  FaDownload,
  FaEye,
  FaUsers,
} from "react-icons/fa";
import { ReactTyped } from "react-typed";
import { motion as Motion } from "framer-motion";
import { HERO_STATS, PROFILE } from "../data/portfolioData";
import {
  AmbientBackdrop,
  AnimatedCounter,
  SectionHeading,
} from "./MotionPrimitives";

const highlights = [
  {
    icon: FaUserGraduate,
    text: "Hi, I'm ",
    highlight: "Nilesh Vasant Rathod",
    rest: ", a 2026 Computer Science & Engineering graduate (8.01 CGPA) based in Mumbai, Maharashtra, India.",
  },
  {
    icon: FaJava,
    text: "Strong foundation in ",
    highlight:
      "Core Java, Java 8, OOP, Collections, Spring Boot, Spring MVC, Spring Security, Hibernate, Spring Data JPA, JDBC, JSP & Servlets",
    rest: " for building secure, database-driven backend systems.",
  },
  {
    icon: FaCode,
    text: "Experienced on the frontend with ",
    highlight:
      "React.js, JavaScript (ES6+), Redux, Axios, HTML5, CSS3, Tailwind CSS & Bootstrap",
    rest: ", connecting clean responsive UIs to RESTful APIs.",
  },
  {
    icon: FaRocket,
    text: "Completed ",
    highlight:
      "Full Stack Java Development Training at Net-Tech India, Thane & a Java Programming Virtual Internship at Sumerix Global",
    rest: ", applying Git, GitHub, Postman, Maven, JUnit, and Mockito.",
  },
  {
    icon: FaUsers,
    text: "Active ",
    highlight: "National Service Scheme (NSS) Volunteer",
    rest: " — participated in a 7-day special camp leading community development, cleanliness drives, and social awareness initiatives.",
  },
  {
    icon: FaLightbulb,
    text: "Continuously upskilling through ",
    highlight:
      "5★ HackerRank Java practice, SQL certification & Scaler System Design masterclasses",
    rest: ".",
  },
  {
    icon: FaBullseye,
    text: "Currently seeking ",
    highlight:
      "entry-level Java Developer / Java Full Stack Developer opportunities",
    rest: " to contribute clean code, collaborate with engineering teams, and deliver impactful products.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 bg-gradient-to-b from-gray-950 via-gray-900 to-black text-gray-200 scroll-mt-20 overflow-hidden"
    >
      <AmbientBackdrop />

      <div className="relative max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Profile & Summary"
          title="About Me"
          subtitle="Computer Science Engineering graduate (2026) passionate about Java Full Stack Development, clean backend architecture, and intuitive React user interfaces."
        />

        {/* Animated Key Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {HERO_STATS.map((stat, idx) => (
            <Motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="rounded-xl bg-gray-900/70 border border-cyan-500/30 p-5 text-center backdrop-blur-md shadow-[0_0_25px_rgba(6,182,212,0.12)]"
            >
              <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-400">
                <AnimatedCounter
                  value={stat.value}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                />
              </div>
              <div className="text-xs uppercase tracking-wider text-gray-400 mt-1.5 font-medium">
                {stat.label}
              </div>
            </Motion.div>
          ))}
        </div>

        {/* Main Layout */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* LEFT: Description Cards */}
          <Motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="space-y-5 bg-gray-800/50 backdrop-blur-md border border-cyan-600/70 rounded-2xl p-7 sm:p-8 shadow-[0_4px_30px_rgba(0,255,255,0.2)] hover:shadow-[0_0_40px_rgba(6,182,212,0.45)] transition-shadow duration-500 order-2 md:order-1"
          >
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="flex items-start gap-3.5 text-sm sm:text-base leading-relaxed"
                >
                  <span className="p-2 rounded-lg bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 shrink-0 mt-0.5">
                    <Icon />
                  </span>
                  <p className="text-gray-300">
                    {item.text}
                    {item.highlight && (
                      <span className="text-cyan-300 font-semibold">
                        {item.highlight}
                      </span>
                    )}
                    {item.rest}
                  </p>
                </Motion.div>
              );
            })}
          </Motion.div>

          {/* RIGHT: Profile Image + Typing + Resume Buttons */}
          <Motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center justify-center text-center order-1 md:order-2"
          >
            <Motion.div
              whileHover={{ scale: 1.04, rotate: 1 }}
              transition={{ type: "spring", stiffness: 220 }}
              className="group relative w-72 h-[390px] overflow-hidden rounded-2xl border border-cyan-500/70 shadow-[0_4px_30px_rgba(0,255,255,0.28)] hover:shadow-[0_0_45px_rgba(6,182,212,0.65)] transition-shadow duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/20 to-indigo-500/20 opacity-20 group-hover:opacity-45 transition-opacity duration-500 rounded-2xl pointer-events-none" />
              <img
                src="/Image/nileshpp.jpg"
                alt={PROFILE.name}
                className="w-full h-full object-cover rounded-2xl"
              />
            </Motion.div>

            <h3 className="text-xl md:text-2xl font-semibold mt-6">
              <span className="inline-block relative min-w-[280px]">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 animate-gradient">
                  <ReactTyped
                    strings={PROFILE.typedRoles}
                    typeSpeed={60}
                    backSpeed={40}
                    loop
                  />
                </span>
              </span>
            </h3>

            <p className="mt-2 text-gray-400 italic text-sm max-w-sm">
              {PROFILE.tagline}
            </p>

            {/* View & Download Resume Actions */}
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-sky-600 hover:from-cyan-500 hover:to-sky-500 text-white font-semibold px-6 py-3 rounded-lg shadow-lg shadow-cyan-500/25 transition focus:outline-none focus:ring-4 focus:ring-cyan-400/40"
              >
                <FaEye />
                View Resume
              </Motion.a>

              <Motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={PROFILE.resumeUrl}
                download="Nilesh_Vasant_Rathod_Resume.pdf"
                className="inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-cyan-500/40 text-cyan-200 font-semibold px-5 py-3 rounded-lg shadow-lg transition focus:outline-none focus:ring-4 focus:ring-cyan-400/40"
              >
                <FaDownload />
                Download PDF
              </Motion.a>
            </div>
          </Motion.div>
        </div>
      </div>
    </section>
  );
}
