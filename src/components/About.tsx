import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-32 px-6 md:px-12 lg:px-24 bg-white border-t border-border">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-primary tracking-[0.2em] text-sm uppercase mb-6 block font-mono" data-testid="text-about-subtitle">
            {t.about.subtitle}
          </span>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
            <h2 className="lg:col-span-4 text-4xl md:text-5xl font-bold leading-tight text-foreground" data-testid="text-about-heading">
              {t.about.heading}
            </h2>

            <div className="lg:col-span-8 space-y-8 text-lg md:text-xl text-muted-foreground leading-relaxed font-sans">
              <p data-testid="text-about-p1" className="text-justify">
                {t.about.p1}
              </p>
              <p data-testid="text-about-p2" className="text-justify">{t.about.p2}</p>
              <p data-testid="text-about-p3" className="text-justify">
                {t.about.p3}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
