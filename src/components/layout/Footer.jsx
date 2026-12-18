import { LuArrowUp } from "react-icons/lu";
import { PRIMARY_SOCIALS, PROFILE } from "../../data/portfolioData";

export default function Footer({ onScrollTop }) {
  return (
    <footer
      className="border-t py-10 px-6"
      style={{
        backgroundColor: "var(--bg-secondary)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p
            className="font-heading font-bold text-base"
            style={{ color: "var(--text-primary)" }}
          >
            {PROFILE.name}
          </p>
          <p className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>
            {PROFILE.roleTitle} · &copy; {new Date().getFullYear()} All Rights Reserved
          </p>
        </div>

        <div className="flex items-center gap-3">
          {PRIMARY_SOCIALS.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="p-2.5 rounded-xl border transition hover:-translate-y-0.5"
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-secondary)",
                }}
              >
                <Icon className="text-base" />
              </a>
            );
          })}

          <button
            type="button"
            onClick={onScrollTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition hover:-translate-y-0.5"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
              color: "var(--accent-primary)",
            }}
          >
            <LuArrowUp />
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
