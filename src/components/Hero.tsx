import { motion } from "framer-motion";
import BinaryBg from "./BinaryBg";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="min-h-[100dvh] flex flex-col justify-center relative overflow-hidden px-6 md:px-12 lg:px-24"
      style={{
        background: "linear-gradient(160deg, #2e3a6e 0%, #3d4f8a 45%, #5465a8 100%)",
      }}
    >
      <BinaryBg density={220} />

      <div className="absolute top-1/3 left-1/4 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(255,255,255,0.08) 0%, transparent 70%)" }} />

      <div className="max-w-5xl z-10 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="font-mono tracking-[0.2em] text-sm md:text-base uppercase mb-6 block" style={{ color: "rgba(255,255,255,0.7)" }} data-testid="text-hero-greeting">
            {t.hero.subtitle}
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] mb-8 tracking-tight text-white" data-testid="text-hero-title">
            {t.hero.titleLine1}<br className="hidden md:block" />
            {t.hero.titleLine2}<br className="hidden md:block" />
            <span style={{ backgroundImage: "linear-gradient(90deg, #a8b8ff, #ffffff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              {t.hero.titleHighlight}
            </span>
          </h1>
        </motion.div>

        <motion.p
          className="text-lg md:text-xl text-white/70 max-w-2xl mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          data-testid="text-hero-description"
        >
          {t.hero.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
        >
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="px-8 py-4 font-bold text-sm tracking-wide uppercase transition-all duration-300 text-white"
              style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.5)" }}
              data-testid="link-view-work"
            >
              {t.hero.seeWork}
            </a>
            <a
              href="#get-started"
              className="px-8 py-4 font-bold text-sm tracking-wide uppercase transition-all duration-300 text-white"
              style={{ background: "linear-gradient(90deg, #3d4f8a, #5465a8)", border: "1px solid rgba(255,255,255,0.2)" }}
              data-testid="link-start-project"
            >
              {t.hero.startProject}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
