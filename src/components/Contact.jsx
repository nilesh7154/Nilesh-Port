import { useState } from "react";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { motion as Motion } from "framer-motion";
import emailjs from "emailjs-com";
import { PROFILE, SOCIAL_LINKS } from "../data/portfolioData";

function Input({ name, placeholder, type = "text" }) {
  return (
    <input
      name={name}
      type={type}
      placeholder={placeholder}
      required
      className="w-full p-4 rounded-md bg-gray-900 border border-gray-700 text-gray-200 placeholder-gray-500 transition focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 hover:border-cyan-500 shadow-inner"
    />
  );
}

function Textarea({ name, placeholder }) {
  return (
    <textarea
      name={name}
      placeholder={placeholder}
      required
      className="w-full p-4 h-32 rounded-md bg-gray-900 border border-gray-700 text-gray-200 placeholder-gray-500 transition focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 hover:border-cyan-500 shadow-inner resize-none"
    />
  );
}

export default function Contact() {
  const [status, setStatus] = useState("idle");

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        e.target,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setStatus("success");
          e.target.reset();
          setTimeout(() => setStatus("idle"), 4000);
        },
        () => {
          setStatus("error");
          setTimeout(() => setStatus("idle"), 4000);
        }
      );
  };

  return (
    <section
      id="contact"
      className="relative py-24 bg-gradient-to-b from-gray-950 via-gray-900 to-black text-gray-200 scroll-mt-20"
    >
      <div className="relative max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-6 tracking-wide underline decoration-cyan-400 underline-offset-8 text-white">
          Contact Me
        </h2>
        <p className="text-center text-cyan-300 mb-12 max-w-xl mx-auto">
          Open to full-time entry-level roles, internships, and collaborative
          full-stack projects. Feel free to reach out below.
        </p>

        <div className="grid md:grid-cols-2 gap-10 items-stretch">
          {/* LEFT: Contact Details */}
          <div className="flex flex-col bg-gray-800/50 backdrop-blur-md border border-cyan-600/80 rounded-xl shadow-[0_4px_30px_rgba(0,255,255,0.22)] hover:shadow-[0_0_40px_10px_rgba(0,255,255,0.45)] transition-shadow duration-500 overflow-hidden">
            <img
              src="/Image/connect.jpg"
              alt={PROFILE.name}
              loading="lazy"
              decoding="async"
              className="w-full h-[260px] object-cover"
            />

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div className="mt-2 space-y-4 text-left text-sm sm:text-base mx-auto w-fit">
                <div className="flex items-center gap-3 text-gray-200">
                  <MdEmail className="text-cyan-400 text-xl shrink-0" />
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="hover:text-cyan-300 hover:underline break-all"
                  >
                    {PROFILE.email}
                  </a>
                </div>

                <div className="flex items-center gap-3 text-gray-200">
                  <MdPhone className="text-cyan-400 text-xl shrink-0" />
                  <a
                    href={PROFILE.phoneHref}
                    className="hover:text-cyan-300 hover:underline"
                  >
                    {PROFILE.phone}
                  </a>
                </div>

                <div className="flex items-center gap-3 text-gray-200">
                  <MdLocationOn className="text-cyan-400 text-xl shrink-0" />
                  <span>
                    {PROFILE.location}{" "}
                    <span className="text-gray-400 text-xs">
                      (Hometown: {PROFILE.hometown})
                    </span>
                  </span>
                </div>
              </div>

              <div className="pt-6">
                <p className="mb-3 text-center text-gray-300 font-semibold text-sm uppercase tracking-wider">
                  Connect with me
                </p>
                <div className="flex flex-wrap justify-center gap-3 text-xl">
                  {SOCIAL_LINKS.map(({ href, icon: IconComponent, label, shadow, color }) => {
                    const SocialIcon = IconComponent;
                    return (
                      <Motion.a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        title={label}
                        whileHover={{ scale: 1.18, y: -2 }}
                        whileTap={{ scale: 0.92 }}
                        className={`p-2.5 rounded-full transition duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${shadow} ${color}`}
                      >
                        <SocialIcon />
                      </Motion.a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Contact Form */}
          <form
            onSubmit={sendEmail}
            className="space-y-5 rounded-xl p-8 bg-gray-800/50 backdrop-blur-md border border-cyan-600/80 shadow-[0_4px_30px_rgba(0,255,255,0.22)] hover:shadow-[0_0_40px_10px_rgba(0,255,255,0.45)] transition-shadow duration-500 h-full flex flex-col justify-between"
          >
            <div className="space-y-5">
              <div className="grid md:grid-cols-2 gap-4">
                <Input name="name" placeholder="Your Name" />
                <Input name="phone" placeholder="Phone Number" />
              </div>
              <Input name="email" placeholder="Email" type="email" />
              <Input name="subject" placeholder="Subject" />
              <Textarea name="message" placeholder="Your Message" />
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full bg-cyan-700 hover:bg-cyan-600 disabled:opacity-60 text-white font-semibold px-8 py-4 rounded-md shadow-lg transition-transform active:scale-95 focus:outline-none focus:ring-4 focus:ring-cyan-400 cursor-pointer"
              >
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>

              {status === "success" && (
                <p className="text-green-400 font-semibold text-center">
                  Message sent successfully!
                </p>
              )}
              {status === "error" && (
                <p className="text-red-400 font-semibold text-center">
                  Something went wrong. Please try again.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
