import { motion as Motion } from "framer-motion";
import { Link } from "react-scroll";
import { FaArrowUp } from "react-icons/fa";
import { PROFILE } from "../data/portfolioData";

export default function Footer() {
  return (
    <Motion.footer
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-gradient-to-t from-black via-gray-950 to-gray-900 border-t border-cyan-900/30 text-gray-400 text-center py-10 px-4 select-none"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-4">
        <Link
          to="home"
          smooth
          duration={600}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-900 border border-cyan-500/40 text-cyan-300 hover:text-cyan-200 hover:border-cyan-400 text-xs font-semibold uppercase tracking-wider cursor-pointer transition"
        >
          <FaArrowUp />
          Back to Top
        </Link>

        <div className="text-sm space-y-1 text-gray-400 font-light tracking-wide">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.name}. All Rights Reserved.
          </p>
          <p>
            Crafted with React, Tailwind CSS &amp; Framer Motion by{" "}
            <span className="text-cyan-400 font-semibold">
              {PROFILE.shortName}
            </span>
          </p>
        </div>
      </div>
    </Motion.footer>
  );
}
