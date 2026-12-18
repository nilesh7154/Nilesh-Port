import { motion as Motion } from "framer-motion";
import { PROFILE, SOCIAL_LINKS } from "../data/portfolioData";

export default function Footer() {
  return (
    <Motion.footer
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true }}
      className="bg-gradient-to-t from-black via-gray-900 to-gray-950 border-t border-gray-800 text-gray-400 text-center py-10 px-4 select-none"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-4">
        <div className="flex flex-wrap justify-center gap-4 text-lg">
          {SOCIAL_LINKS.map((social) => {
            const SocialIcon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className={`p-2 rounded-full hover:bg-gray-800 transition-colors ${social.color}`}
              >
                <SocialIcon />
              </a>
            );
          })}
        </div>

        <div className="text-sm space-y-1 text-gray-400 font-light tracking-wide">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.name}. All Rights Reserved.
          </p>
          <p className="text-xs text-gray-500">
            {PROFILE.headline} · {PROFILE.location}
          </p>
        </div>
      </div>
    </Motion.footer>
  );
}
