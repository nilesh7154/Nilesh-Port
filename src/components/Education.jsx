import { motion as Motion } from "framer-motion";
import { FaHandsHelping, FaCheckCircle } from "react-icons/fa";
import { EDUCATION_TIMELINE, EXTRACURRICULAR } from "../data/portfolioData";

const TYPE_BADGE_STYLES = {
  Education: "bg-cyan-900/50 text-cyan-300 border-cyan-500/40",
  Training: "bg-violet-900/50 text-violet-300 border-violet-500/40",
  Internship: "bg-emerald-900/50 text-emerald-300 border-emerald-500/40",
};

export default function Education() {
  return (
    <section
      id="education"
      className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black text-gray-300 px-4 sm:px-6 py-24"
    >
      <h2 className="text-4xl font-bold text-center mb-14 underline underline-offset-8 decoration-cyan-500 text-white">
        Education &amp; Experience
      </h2>

      <div className="relative max-w-5xl mx-auto">
        {/* Vertical center timeline line */}
        <div className="hidden sm:block absolute left-1/2 transform -translate-x-1/2 top-[-24px] bottom-[-24px] w-1 bg-cyan-600/80 rounded-full z-0" />

        <div className="relative z-10 space-y-10">
          {EDUCATION_TIMELINE.map((edu, index) => {
            const isLeft = edu.side === "left";
            const badgeStyle =
              TYPE_BADGE_STYLES[edu.type] || TYPE_BADGE_STYLES.Education;

            return (
              <Motion.div
                key={`${edu.year}-${edu.degree}`}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: "easeOut", delay: index * 0.05 }}
                viewport={{ once: true }}
                className="relative flex flex-col sm:flex-row items-center group"
              >
                {/* Center timeline marker */}
                <div className="hidden sm:block absolute left-1/2 transform -translate-x-1/2 w-5 h-5 bg-cyan-400 border-[5px] border-gray-900 rounded-full z-20 animate-pulse-fast" />

                {/* Connector line */}
                <div
                  className={`hidden sm:block absolute top-1/2 h-0.5 w-[calc(50%-20px)] bg-cyan-500/70 ${
                    isLeft ? "right-1/2" : "left-1/2"
                  }`}
                />

                {/* Timeline Card */}
                <Motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 220 }}
                  className={`w-full sm:w-[47%] px-6 py-5 bg-gray-800/60 border border-cyan-600/80 backdrop-blur-md rounded-xl 
                    shadow-[0_0_28px_rgba(6,182,212,0.22)] hover:shadow-[0_0_42px_rgba(6,182,212,0.45)]
                    transition duration-300 ease-in-out
                    ${isLeft ? "sm:mr-auto text-left" : "sm:ml-auto text-left"}
                  `}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span className="text-xs bg-gray-700/90 text-gray-200 px-3 py-1 rounded-full font-medium">
                      {edu.year}
                    </span>
                    <span
                      className={`text-xs px-2.5 py-0.5 rounded-full border font-semibold ${badgeStyle}`}
                    >
                      {edu.type}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-semibold text-white">
                    {edu.degree}
                  </h3>

                  {edu.stream && (
                    <p className="text-sm text-gray-300 font-medium mt-1">
                      {edu.stream}
                    </p>
                  )}

                  <p className="text-cyan-400 text-sm sm:text-base mt-1">
                    {edu.institute}
                  </p>

                  <p className="text-sm italic text-sky-400 mt-0.5">
                    {edu.board}
                  </p>

                  <p className="text-xs sm:text-sm text-gray-300 font-semibold mt-2 inline-block bg-gray-900/70 px-3 py-1 rounded-md border border-gray-700">
                    {edu.score}
                  </p>
                </Motion.div>
              </Motion.div>
            );
          })}
        </div>
      </div>

      {/* Extracurricular Activities */}
      <div className="max-w-5xl mx-auto mt-20">
        <h3 className="text-2xl font-bold text-center text-white mb-8">
          Extracurricular &amp; Community Service
        </h3>

        <div className="grid gap-6">
          {EXTRACURRICULAR.map((item) => (
            <Motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="rounded-xl p-6 sm:p-7 bg-gray-800/50 border border-cyan-600/70 backdrop-blur-md shadow-[0_4px_24px_rgba(6,182,212,0.18)]"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="p-2.5 rounded-lg bg-cyan-500/15 text-cyan-400 text-xl">
                  <FaHandsHelping />
                </span>
                <h4 className="text-xl font-semibold text-white">
                  {item.title}
                </h4>
              </div>
              <ul className="space-y-2.5 text-gray-300 text-sm sm:text-base">
                {item.highlights.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <FaCheckCircle className="text-cyan-400 mt-1 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pulse-fast {
          0% { transform: scale(1); opacity: 1; }
          70% { transform: scale(1.5); opacity: 0; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        .animate-pulse-fast {
          animation: pulse-fast 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </section>
  );
}
