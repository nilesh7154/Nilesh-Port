import { useEffect, useRef, useState } from "react";
import emailjs from "emailjs-com";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import {
  LuCopy,
  LuExternalLink,
  LuMail,
  LuMapPin,
  LuPhone,
  LuSend,
} from "react-icons/lu";
import { ALL_SOCIALS, PROFILE } from "../../data/portfolioData";
import SectionHeading from "../common/SectionHeading";
import SpotlightCard from "../common/SpotlightCard";
import { useToast } from "../common/ToastProvider";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ConnectionVisualBanner() {
  const prefersReducedMotion = useReducedMotion();
  const [bannerIndex, setBannerIndex] = useState(0);
  const banners = PROFILE.contactBanners || [
    {
      src: PROFILE.contactBannerWebp,
      alt: "Hands connecting digitally",
      label: "Connect",
      width: 728,
      height: 408,
    },
  ];
  const current = banners[bannerIndex] || banners[0];

  useEffect(() => {
    if (prefersReducedMotion || banners.length < 2) return undefined;
    const timer = setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % banners.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [prefersReducedMotion, banners.length]);

  return (
    <div className="relative w-full aspect-[16/9] overflow-hidden group/banner bg-[#070B14]">
      <AnimatePresence mode="wait">
        <Motion.img
          key={current.src}
          src={current.src}
          alt={current.alt}
          width={current.width}
          height={current.height}
          loading="lazy"
          decoding="async"
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, scale: 1.09, filter: "brightness(0.82)" }
          }
          animate={{ opacity: 1, scale: 1.02, filter: "brightness(1)" }}
          exit={
            prefersReducedMotion
              ? undefined
              : { opacity: 0, scale: 0.98, filter: "brightness(0.85)" }
          }
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover/banner:scale-105"
        />
      </AnimatePresence>

      {/* Subtle connection spark ring where fingertips touch */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <Motion.div
            animate={{ scale: [0.85, 1.35, 0.85], opacity: [0.18, 0.42, 0.18] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            className="w-24 h-24 rounded-full blur-xl"
            style={{
              background:
                "radial-gradient(circle, var(--accent-primary), transparent 70%)",
            }}
          />
        </div>
      )}

      {/* Smooth horizontal scan beam on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full group-hover/banner:translate-x-[340%] transition-transform duration-1000 ease-in-out"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.22), transparent)",
        }}
      />

      {/* Bottom fade into card surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
        style={{
          background: "linear-gradient(to top, var(--card-glass), transparent)",
        }}
      />

      {/* Switcher dots for the two connection artworks */}
      {banners.length > 1 && (
        <div
          className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full border backdrop-blur-md"
          style={{
            backgroundColor: "var(--glass-bg)",
            borderColor: "var(--border-subtle)",
          }}
        >
          {banners.map((banner, idx) => {
            const active = idx === bannerIndex;
            return (
              <button
                key={banner.src}
                type="button"
                onClick={() => setBannerIndex(idx)}
                aria-label={`Show ${banner.label} artwork`}
                className="h-1.5 rounded-full transition-all duration-300 cursor-pointer"
                style={{
                  width: active ? "18px" : "7px",
                  backgroundColor: active
                    ? "var(--accent-primary)"
                    : "var(--text-muted)",
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function Contact() {
  const formRef = useRef(null);
  const copyTimerRef = useRef(null);
  const { notify } = useToast();
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });

  const isEmailJsConfigured = Boolean(
    import.meta.env.VITE_EMAILJS_SERVICE_ID &&
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID &&
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  );

  const validate = () => {
    const next = {};
    if (formState.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_RE.test(formState.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (formState.subject.trim().length < 3) {
      next.subject = "Please enter a short subject.";
    }
    if (formState.message.trim().length < 10) {
      next.message = "Please share a brief message (at least 10 characters).";
    }
    return next;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2200);
      notify(`Copied ${PROFILE.email}`);
    } catch {
      notify("Unable to copy email automatically", "error");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const openMailtoFallback = () => {
    const subject = encodeURIComponent(formState.subject.trim());
    const body = encodeURIComponent(
      `From: ${formState.name.trim()} (${formState.email.trim()})\n\n${formState.message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formState.website) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!isEmailJsConfigured || !formRef.current) {
      notify("Email service not configured — opening your email client.", "info");
      openMailtoFallback();
      return;
    }

    setSending(true);
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setSubmitted(true);
      notify("Message sent! I will get back to you soon.");
      setFormState({ name: "", email: "", subject: "", message: "", website: "" });
      setErrors({});
    } catch {
      notify(
        "Direct delivery failed — please email rathodnilesh7154@gmail.com directly.",
        "error",
        5000
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 px-4 sm:px-6"
      style={{ backgroundColor: "var(--bg-secondary)" }}
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact Me"
          subtitle="Direct email, phone, and inquiry form for engineering roles, interview scheduling, or collaborations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left: Direct Channels */}
          <SpotlightCard className="lg:col-span-5 overflow-hidden flex flex-col justify-between">
            <div>
              <ConnectionVisualBanner />

              <div className="p-6 space-y-5">
                <div className="space-y-3.5 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-2.5 min-w-0 hover:underline"
                      style={{ color: "var(--text-primary)" }}
                    >
                      <LuMail
                        className="text-lg shrink-0"
                        style={{ color: "var(--accent-primary)" }}
                      />
                      <span className="truncate">{PROFILE.email}</span>
                    </a>
                    <Motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={handleCopyEmail}
                      aria-label={copied ? "Email copied" : "Copy email address"}
                      title={copied ? "Copied!" : "Copy email"}
                      className="p-2 rounded-lg border shrink-0 cursor-pointer transition-colors hover:opacity-85"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        borderColor: copied
                          ? "var(--accent-highlight)"
                          : "var(--border-subtle)",
                        color: copied
                          ? "var(--accent-highlight)"
                          : "var(--accent-primary)",
                      }}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copied ? (
                          <Motion.svg
                            key="check"
                            initial={{ scale: 0.6, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.6, opacity: 0 }}
                            transition={{ duration: 0.16 }}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-3.5 h-3.5"
                          >
                            <Motion.path
                              d="M5 13l4 4L19 7"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ duration: 0.24 }}
                            />
                          </Motion.svg>
                        ) : (
                          <Motion.span
                            key="copy"
                            initial={{ scale: 0.7, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.7, opacity: 0 }}
                            transition={{ duration: 0.14 }}
                            className="inline-flex"
                          >
                            <LuCopy className="text-sm" />
                          </Motion.span>
                        )}
                      </AnimatePresence>
                    </Motion.button>
                  </div>

                  <a
                    href={PROFILE.phoneHref}
                    className="flex items-center gap-2.5 hover:underline"
                    style={{ color: "var(--text-primary)" }}
                  >
                    <LuPhone
                      className="text-lg shrink-0"
                      style={{ color: "var(--accent-primary)" }}
                    />
                    <span>{PROFILE.phone}</span>
                  </a>

                  <div
                    className="flex items-start gap-2.5"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <LuMapPin
                      className="text-lg shrink-0 mt-0.5"
                      style={{ color: "var(--accent-primary)" }}
                    />
                    <span>
                      {PROFILE.location}{" "}
                      <span className="text-xs">(Hometown: {PROFILE.hometown})</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="px-6 pb-6 pt-4 border-t"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <p
                className="font-mono-code text-xs uppercase tracking-wider mb-3"
                style={{ color: "var(--text-muted)" }}
              >
                Social &amp; Coding Profiles
              </p>
              <div className="flex flex-wrap gap-2.5">
                {ALL_SOCIALS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <Motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      title={`${social.label} (${social.handle})`}
                      whileHover={{ y: -3, scale: 1.08 }}
                      whileTap={{ scale: 0.94 }}
                      transition={{ type: "spring", stiffness: 320, damping: 20 }}
                      className="p-2.5 rounded-xl border transition-colors"
                      style={{
                        backgroundColor: "var(--bg-secondary)",
                        borderColor: "var(--border-subtle)",
                        color: "var(--text-primary)",
                      }}
                    >
                      <Icon className="text-base" />
                    </Motion.a>
                  );
                })}
              </div>
            </div>
          </SpotlightCard>

          {/* Right: Accessible Validated Contact Form */}
          <SpotlightCard className="lg:col-span-7 p-6 sm:p-8">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 h-full flex flex-col justify-between"
            >
              {/* Honeypot anti-spam field */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={formState.website}
                onChange={handleChange}
                className="hidden"
                aria-hidden="true"
              />

              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium mb-1.5"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="Recruiter or Your Name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "error-name" : undefined}
                      className="w-full px-4 py-3 rounded-xl border text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]/25 focus:border-[var(--accent-primary)]"
                      style={{
                        backgroundColor: "var(--bg-secondary)",
                        borderColor: errors.name ? "#F43F5E" : "var(--border-subtle)",
                        color: "var(--text-primary)",
                      }}
                    />
                    {errors.name && (
                      <p id="error-name" className="text-xs text-rose-400 mt-1">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium mb-1.5"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "error-email" : undefined}
                      className="w-full px-4 py-3 rounded-xl border text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]/25 focus:border-[var(--accent-primary)]"
                      style={{
                        backgroundColor: "var(--bg-secondary)",
                        borderColor: errors.email ? "#F43F5E" : "var(--border-subtle)",
                        color: "var(--text-primary)",
                      }}
                    />
                    {errors.email && (
                      <p id="error-email" className="text-xs text-rose-400 mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium mb-1.5"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formState.subject}
                    onChange={handleChange}
                    placeholder="Software Engineer Opportunity / Project Inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? "error-subject" : undefined}
                    className="w-full px-4 py-3 rounded-xl border text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]/25 focus:border-[var(--accent-primary)]"
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      borderColor: errors.subject ? "#F43F5E" : "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                  />
                  {errors.subject && (
                    <p id="error-subject" className="text-xs text-rose-400 mt-1">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium mb-1.5"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Share role details, interview scheduling, or project context..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "error-message" : undefined}
                    className="w-full px-4 py-3 rounded-xl border text-sm resize-none transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]/25 focus:border-[var(--accent-primary)]"
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      borderColor: errors.message ? "#F43F5E" : "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                  />
                  {errors.message && (
                    <p id="error-message" className="text-xs text-rose-400 mt-1">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <AnimatePresence>
                {submitted && (
                  <Motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22 }}
                    className="flex items-center gap-2.5 px-4 py-3 rounded-xl border text-xs sm:text-sm font-medium"
                    style={{
                      backgroundColor: "var(--bg-elevated)",
                      borderColor: "var(--accent-highlight)",
                      color: "var(--accent-highlight)",
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-4 h-4 shrink-0"
                    >
                      <Motion.path
                        d="M5 13l4 4L19 7"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.35 }}
                      />
                    </svg>
                    <span>Thank you! Your message has been delivered.</span>
                  </Motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={sending}
                  className="btn-shine group flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-950 cursor-pointer transition hover:opacity-95 disabled:opacity-60"
                  style={{
                    background:
                      "linear-gradient(120deg, var(--accent-primary), var(--accent-highlight))",
                  }}
                >
                  <LuSend className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span>{sending ? "Sending Message..." : "Send Message"}</span>
                </button>

                <button
                  type="button"
                  onClick={openMailtoFallback}
                  className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl border text-xs font-semibold cursor-pointer transition hover:opacity-85"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                >
                  <LuExternalLink />
                  <span>Email App</span>
                </button>
              </div>
            </form>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
