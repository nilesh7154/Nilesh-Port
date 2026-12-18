import { useRef } from "react";
import { motion as Motion, useScroll, useSpring } from "framer-motion";
import { FaGraduationCap, FaBriefcase, FaCertificate, FaHandsHelping } from "react-icons/fa";
import { EDUCATION_TIMELINE, EXTRACURRICULAR } from "../data/portfolioData";
import { AmbientBackdrop, SectionHeading } from "./MotionPrimitives";

const TYPE_META = {
  Education: {
    icon: FaGraduationCap,
    pill: "bg-cyan-950/80 text-cyan-300 border-cyan-500/40",
  },
  Training: {
    icon: FaCertificate,
    pill: "bg-sky-950/80 text-sky-300 border-sky-500/40",
  },
  Internship: {
    icon: FaBriefcase,
    pill: "bg-emerald-950/80 text-emerald-300 border-emerald-500/40",
  },
};

export default function Education() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section
      id="education"
      className="relative min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black text-gray-300 px-4 sm:px-6 py-24 overflow-hidden"
    >
      <AmbientBackdrop />

      <div className="relative max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Academic & Training Journey"
          title="Education & Experience"
          subtitle="B.E. Computer Science Engineering paired with intensive Full Stack Java training, virtual internship experience, and community leadership."
        />

        {/* Animated Vertical Timeline */}
        <div ref={timelineRef} className="relative mt-12">
          {/* Background track */}
          <div className="hidden sm:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-cyan-950 rounded-full" />
          {/* Scroll-drawn progress line */}
          <Motion.div
            style={{ scaleY: lineScaleY }}
            className="hidden sm:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-400 via-sky-500 to-indigo-500 origin-top rounded-full shadow-[0_0_14px_rgba(6,182,212,0.7)]"
          />

          <div className="relative z-10 space-y-10">
            {EDUCATION_TIMELINE.map((item, index) => {
              const isLeft = item.side === "left";
              const meta = TYPE_META[item.type] || TYPE_META.Education;
              const TypeIcon = meta.icon;

              return (
                <Motion.div
                  key={item.degree + item.year}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, ease: "easeOut", delay: index * 0.06 }}
                  className="relative flex flex-col sm:flex-row items-center group"
                >
                  {/* Center Dot */}
                  <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 items-center justify-center z-20">
                    <span className="w-5 h-5 rounded-full bg-cyan-400 border-4 border-gray-950 shadow-[0_0_16px_rgba(6,182,212,0.9)]" />
                    <span className="absolute w-7 h-7 rounded-full border border-cyan-400/60 animate-ping" />
                  </div>

                  {/* Connector Line */}
                  <div
                    className={`hidden sm:block absolute top-1/2 h-0.5 w-[calc(50%-22px)] bg-gradient-to-r from-cyan-500/70 to-sky-500/30 ${
                      isLeft ? "right-1/2" : "left-1/2"
                    }`}
                  />

                  {/* Card */}
                  <Motion.div
                    whileHover={{ scale: 1.03, y: -3 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: "spring", stiffness: 220 }}
                    className={`w-full sm:w-[46%] px-6 py-5 bg-gray-800/60 border border-cyan-500/50 backdrop-blur-md rounded-xl shadow-[0_4px_25px_rgba(6,182,212,0.2)] hover:shadow-[0_0_40px_rgba(6,182,212,0.45)] transition duration-300 ${
                      isLeft ? "sm:mr-auto text-left" : "sm:ml-auto text-left"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <span className="text-xs font-medium bg-gray-900/90 text-gray-300 border border-white/10 px-3 py-1 rounded-full">
                        {item.year}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${meta.pill}`}
                      >
                        <TypeIcon className="text-[11px]" />
                        {item.type}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                      {item.degree}
                    </h3>
                    {item.stream && (
                      <p className="text-sm text-gray-300 font-medium mt-1">
                        {item.stream}
                      </p>
                    )}
                    <p className="text-cyan-400 text-sm sm:text-base mt-1.5 font-medium">
                      {item.institute}
                    </p>
                    <p className="text-xs sm:text-sm italic text-sky-300/90 mt-0.5">
                      {item.board}
                    </p>
                    <div className="mt-3 pt-2.5 border-t border-white/10 text-xs sm:text-sm font-semibold text-emerald-300">
                      {item.score}
                    </div>
                  </Motion.div>
                </Motion.div>
              );
            })}
          </div>
        </div>

        {/* Extracurricular Activities */}
        <Motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          {EXTRACURRICULAR.map((act) => (
            <div
              key={act.title}
              className="rounded-2xl bg-gradient-to-r from-gray-900/90 via-gray-800/70 to-gray-900/90 border border-cyan-500/40 p-6 sm:p-8 shadow-[0_0_30px_rgba(6,182,212,0.16)]"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="p-2.5 rounded-xl bg-cyan-950/90 border border-cyan-500/40 text-cyan-400 text-xl">
                  <FaHandsHelping />
                </span>
                <div>
                  <span className="text-xs uppercase tracking-widest text-cyan-400 font-semibold">
                    Extracurricular &amp; Leadership
                  </span>
                  <h3 className="text-xl font-bold text-white">{act.title}</h3>
                </div>
              </div>
              <ul className="space-y-2 text-sm sm:text-base text-gray-300 list-disc list-inside">
                {act.highlights.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </Motion.div>
      </div>
    </section>
  );
}
