import { useState } from "react";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { FaPaperPlane } from "react-icons/fa";
import { motion as Motion, AnimatePresence } from "framer-motion";
import emailjs from "emailjs-com";
import { PROFILE, SOCIAL_LINKS } from "../data/portfolioData";
import { AmbientBackdrop, SectionHeading } from "./MotionPrimitives";

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);
    setSuccess(false);
    setError(false);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        e.target,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setSending(false);
          setSuccess(true);
          e.target.reset();
          setTimeout(() => setSuccess(false), 4000);
        },
        () => {
          setSending(false);
          setError(true);
          setTimeout(() => setError(false), 4000);
        }
      );
  };

  return (
    <section
      id="contact"
      className="relative py-24 bg-gradient-to-b from-gray-950 via-gray-900 to-black text-gray-200 scroll-mt-20 overflow-hidden"
    >
      <AmbientBackdrop />

      <div className="relative max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact Me"
          subtitle="Open to entry-level Java Full Stack Developer roles, software engineering collaborations, and exciting projects."
        />

        <div className="grid md:grid-cols-2 gap-10 items-stretch">
          {/* LEFT: Info */}
          <Motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col bg-gray-800/55 backdrop-blur-md border border-cyan-500/50 rounded-2xl shadow-[0_4px_30px_rgba(6,182,212,0.2)] hover:shadow-[0_0_40px_rgba(6,182,212,0.45)] transition-shadow duration-500 overflow-hidden"
          >
            <img
              src="/Image/connect.jpg"
              alt={PROFILE.name}
              className="w-full h-[260px] object-cover"
            />
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div className="mt-2 space-y-4 text-left text-sm mx-auto w-fit">
                <div className="flex items-center gap-3 text-gray-300">
                  <MdEmail className="text-cyan-400 text-xl shrink-0" />
                  <a href={`mailto:${PROFILE.email}`} className="hover:text-cyan-300 hover:underline">
                    {PROFILE.email}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <MdPhone className="text-cyan-400 text-xl shrink-0" />
                  <a href={PROFILE.phoneHref} className="hover:text-cyan-300 hover:underline">
                    {PROFILE.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <MdLocationOn className="text-cyan-400 text-xl shrink-0" />
                  <span>
                    {PROFILE.location} ({PROFILE.hometown})
                  </span>
                </div>
              </div>

              {/* Social */}
              <div className="pt-8">
                <p className="mb-3 text-center text-gray-300 font-semibold text-sm">
                  Connect across platforms
                </p>
                <div className="flex flex-wrap justify-center gap-3 text-xl">
                  {SOCIAL_LINKS.map((social) => {
                    const Icon = social.icon;
                    return (
                      <Motion.a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        title={`${social.label} (${social.handle})`}
                        whileHover={{ scale: 1.2, y: -3 }}
                        whileTap={{ scale: 0.92 }}
                        className={`p-2.5 rounded-full bg-gray-900/80 border border-white/10 transition duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${social.shadow} ${social.color}`}
                      >
                        <Icon />
                      </Motion.a>
                    );
                  })}
                </div>
              </div>
            </div>
          </Motion.div>

          {/* RIGHT: Form */}
          <Motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            onSubmit={sendEmail}
            className="space-y-5 rounded-2xl p-7 sm:p-8 bg-gray-800/55 backdrop-blur-md border border-cyan-500/50 shadow-[0_4px_30px_rgba(6,182,212,0.2)] hover:shadow-[0_0_40px_rgba(6,182,212,0.45)] transition-shadow duration-500 flex flex-col justify-between"
          >
            <div className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <Input name="name" placeholder="Your Name" />
                <Input name="phone" placeholder="Phone Number" />
              </div>
              <Input name="email" placeholder="Email Address" type="email" />
              <Input name="subject" placeholder="Subject" />
              <Textarea name="message" placeholder="Your Message" />
            </div>

            <div className="space-y-3 pt-2">
              <Motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                disabled={sending}
                className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-600 to-sky-600 hover:from-cyan-500 hover:to-sky-500 disabled:opacity-60 text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-cyan-500/25 transition focus:outline-none focus:ring-4 focus:ring-cyan-400/50 cursor-pointer"
              >
                <FaPaperPlane className="text-sm" />
                {sending ? "Sending..." : "Send Message"}
              </Motion.button>

              <AnimatePresence>
                {success && (
                  <Motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-emerald-400 font-semibold text-center text-sm"
                  >
                    Message sent successfully!
                  </Motion.p>
                )}
                {error && (
                  <Motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-red-400 font-semibold text-center text-sm"
                  >
                    Something went wrong. Please try again.
                  </Motion.p>
                )}
              </AnimatePresence>
            </div>
          </Motion.form>
        </div>
      </div>
    </section>
  );
}

function Input({ name, placeholder, type = "text" }) {
  return (
    <input
      name={name}
      type={type}
      placeholder={placeholder}
      required
      className="w-full p-4 rounded-xl bg-gray-900/90 border border-gray-700 text-gray-200 placeholder-gray-500 transition focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 hover:border-cyan-500 shadow-inner"
    />
  );
}

function Textarea({ name, placeholder }) {
  return (
    <textarea
      name={name}
      placeholder={placeholder}
      required
      className="w-full p-4 h-32 rounded-xl bg-gray-900/90 border border-gray-700 text-gray-200 placeholder-gray-500 transition focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 hover:border-cyan-500 shadow-inner resize-none"
    />
  );
}
