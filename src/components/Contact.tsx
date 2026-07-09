import { useState } from "react";
import { motion } from "framer-motion";
import BinaryBg from "./BinaryBg";
import { useLanguage } from "@/contexts/LanguageContext";

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
  </svg>
);

export default function Contact() {
  const { t } = useLanguage();
  const ci = t.contactInfo;
  const cf = t.contactForm;

  const [fields, setFields] = useState({ name: "", email: "", company: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      if (!res.ok) throw new Error("Server error");
      setStatus("success");
      setFields({ name: "", email: "", company: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      {/* Contact Info — white section */}
      <section id="contact" className="py-32 px-6 md:px-12 lg:px-24 bg-white border-t border-border relative">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <span className="text-primary tracking-[0.2em] text-sm uppercase mb-4 block font-mono">{ci.subtitle}</span>
            <h2 className="text-4xl md:text-6xl font-bold text-foreground">{ci.heading}</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="border-t border-border pt-8"
            >
              <span className="block text-xs font-mono tracking-widest text-muted-foreground uppercase mb-4">{ci.emailLabel}</span>
              <a
                href="mailto:info@bitflowjo.com"
                className="text-lg font-medium hover:text-primary transition-colors text-foreground break-all"
                data-testid="link-email"
              >
                info@bitflowjo.com
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="border-t border-border pt-8"
            >
              <span className="block text-xs font-mono tracking-widest text-muted-foreground uppercase mb-4">{ci.connectLabel}</span>
              <div className="flex flex-col gap-4">
                <a href="https://www.linkedin.com/company/135305455" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-lg font-medium hover:text-primary transition-colors text-foreground" data-testid="link-social-linkedin">
                  <LinkedInIcon /> LinkedIn
                </a>
                <a href="https://www.instagram.com/bitflow.jo?igsh=MWxtM2xqcTZhc2VwNg==" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-lg font-medium hover:text-primary transition-colors text-foreground" data-testid="link-social-instagram">
                  <InstagramIcon /> Instagram
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="border-t border-border pt-8"
            >
              <span className="block text-xs font-mono tracking-widest text-muted-foreground uppercase mb-4">{ci.responseLabel}</span>
              <p className="text-lg font-medium text-foreground">{ci.responseValue}</p>
              <p className="text-sm text-muted-foreground mt-2">{ci.responseNote}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Get Started — contact form section */}
      <section id="get-started" className="py-32 px-6 md:px-12 lg:px-24 bg-muted/30 border-t border-border relative">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-primary tracking-[0.2em] text-sm uppercase mb-4 block font-mono" data-testid="text-contact-subtitle">{cf.subtitle}</span>
              <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight font-serif text-foreground" data-testid="text-contact-heading">
                {cf.heading}
              </h2>
              <p className="text-xl text-muted-foreground max-w-md">
                {cf.description}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-card p-8 md:p-12 border border-border shadow-sm"
            >
              {status === "success" ? (
                <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mb-6" style={{ background: "linear-gradient(135deg, #2e3a6e, #5465a8)" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <p className="text-xl font-bold mb-2">{cf.successTitle ?? "Message sent!"}</p>
                  <p className="text-muted-foreground text-sm">{cf.successNote ?? "We'll be in touch within 24 hours."}</p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-8 text-xs font-mono tracking-widest uppercase text-primary hover:underline"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form className="space-y-8" onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="name" className="block text-xs font-mono tracking-widest text-muted-foreground uppercase mb-3">{cf.nameLabel}</label>
                    <input
                      type="text"
                      id="name"
                      value={fields.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-border pb-3 text-foreground focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/40"
                      placeholder={cf.namePlaceholder}
                      data-testid="input-contact-name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-mono tracking-widest text-muted-foreground uppercase mb-3">{cf.emailLabel}</label>
                    <input
                      type="email"
                      id="email"
                      value={fields.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-border pb-3 text-foreground focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/40"
                      placeholder={cf.emailPlaceholder}
                      data-testid="input-contact-email"
                    />
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-xs font-mono tracking-widest text-muted-foreground uppercase mb-3">{cf.companyLabel}</label>
                    <input
                      type="text"
                      id="company"
                      value={fields.company}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-border pb-3 text-foreground focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/40"
                      placeholder={cf.companyPlaceholder}
                      data-testid="input-contact-company"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-mono tracking-widest text-muted-foreground uppercase mb-3">{cf.messageLabel}</label>
                    <textarea
                      id="message"
                      value={fields.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="w-full bg-transparent border-b border-border pb-3 text-foreground focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/40 resize-none"
                      placeholder={cf.messagePlaceholder}
                      data-testid="textarea-contact-message"
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-sm text-red-500">Something went wrong. Please try again.</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full py-4 font-bold tracking-widest uppercase text-sm text-white transition-opacity hover:opacity-90 disabled:opacity-60"
                    style={{ background: "linear-gradient(90deg, #2e3a6e, #3d4f8a, #5465a8)" }}
                    data-testid="button-contact-submit"
                  >
                    {status === "sending" ? "Sending…" : cf.submit}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="relative overflow-hidden px-6 md:px-12 lg:px-24 py-16"
        style={{ background: "linear-gradient(160deg, #5465a8 0%, #3d4f8a 50%, #2e3a6e 100%)" }}
      >
        <BinaryBg density={160} />
        <div className="max-w-5xl mx-auto relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <img src="/bitflow-logo.png" alt="BITflow" className="h-10 w-auto object-contain brightness-0 invert" />
          <span className="text-xs font-mono tracking-widest" style={{ color: "rgba(255,255,255,0.45)" }}>
            &copy; {new Date().getFullYear()} {t.footer.copyright}
          </span>
        </div>
      </footer>
    </>
  );
}
