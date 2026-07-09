import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang, t, isRtl } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onDark = !scrolled;

  const navLinks = [
    { label: t.nav.about, href: "#about" },
    { label: t.nav.services, href: "#skills" },
    { label: t.nav.work, href: "#projects" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      dir="ltr"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 h-16 flex items-center justify-between">
        <a href="#hero" className="flex items-center" data-testid="link-logo">
          <img
            src="/bitflow-logo.png"
            alt="BITflow"
            className={`h-10 w-auto object-contain transition-all duration-300 ${onDark ? "brightness-0 invert" : ""}`}
            data-testid="img-logo"
          />
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" data-testid="nav-desktop">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-mono tracking-widest uppercase transition-colors hover:text-primary ${
                onDark ? "text-white/70 hover:text-white" : "text-muted-foreground"
              }`}
              data-testid={`link-nav-${link.label.toLowerCase()}`}
            >
              {link.label}
            </a>
          ))}

          {/* Language switcher */}
          <div className={`flex items-center border rounded overflow-hidden text-xs font-mono tracking-widest ${
            onDark ? "border-white/30" : "border-border"
          }`}>
            <button
              onClick={() => setLang("en")}
              className={`px-3 py-1.5 transition-colors ${
                lang === "en"
                  ? onDark ? "bg-white text-[#2e3a6e]" : "bg-primary text-white"
                  : onDark ? "text-white/60 hover:text-white" : "text-muted-foreground hover:text-foreground"
              }`}
              data-testid="btn-lang-en"
            >
              EN
            </button>
            <button
              onClick={() => setLang("ar")}
              className={`px-3 py-1.5 transition-colors ${
                lang === "ar"
                  ? onDark ? "bg-white text-[#2e3a6e]" : "bg-primary text-white"
                  : onDark ? "text-white/60 hover:text-white" : "text-muted-foreground hover:text-foreground"
              }`}
              data-testid="btn-lang-ar"
            >
              AR
            </button>
          </div>

          <a
            href="#get-started"
            className={`border px-5 py-2 text-xs font-mono tracking-widest uppercase transition-colors ${
              onDark
                ? "border-white/40 text-white hover:border-white hover:bg-white/10"
                : "border-primary text-primary hover:bg-primary hover:text-white"
            }`}
            data-testid="link-nav-cta"
          >
            {t.nav.getStarted}
          </a>
        </nav>

        {/* Mobile hamburger */}
        <div className="md:hidden flex items-center gap-3">
          {/* Mobile language switcher */}
          <div className={`flex items-center border rounded overflow-hidden text-xs font-mono ${
            onDark ? "border-white/30" : "border-border"
          }`}>
            <button
              onClick={() => setLang("en")}
              className={`px-2 py-1 transition-colors ${
                lang === "en"
                  ? onDark ? "bg-white text-[#2e3a6e]" : "bg-primary text-white"
                  : onDark ? "text-white/60" : "text-muted-foreground"
              }`}
            >EN</button>
            <button
              onClick={() => setLang("ar")}
              className={`px-2 py-1 transition-colors ${
                lang === "ar"
                  ? onDark ? "bg-white text-[#2e3a6e]" : "bg-primary text-white"
                  : onDark ? "text-white/60" : "text-muted-foreground"
              }`}
            >AR</button>
          </div>
          <button
            className="flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            data-testid="button-mobile-menu"
            aria-label="Toggle menu"
          >
            <span className={`w-6 h-[1px] transition-all ${onDark ? "bg-white" : "bg-foreground"} ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`w-6 h-[1px] transition-all ${onDark ? "bg-white" : "bg-foreground"} ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`w-6 h-[1px] transition-all ${onDark ? "bg-white" : "bg-foreground"} ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-border overflow-hidden shadow-md"
            data-testid="nav-mobile"
          >
            <div className={`flex flex-col px-6 py-6 gap-6 ${isRtl ? "items-end" : "items-start"}`}>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-mono tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors"
                  data-testid={`link-mobile-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#get-started"
                onClick={() => setMenuOpen(false)}
                className="border border-primary text-primary px-5 py-2 text-xs font-mono tracking-widest uppercase hover:bg-primary hover:text-white transition-colors"
              >
                {t.nav.getStarted}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
