import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="py-32 px-6 md:px-12 lg:px-24 bg-white border-t border-border">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <span className="text-primary tracking-[0.2em] text-sm uppercase mb-4 block font-mono" data-testid="text-skills-subtitle">{t.skills.subtitle}</span>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground" data-testid="text-skills-heading">{t.skills.heading}</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 justify-items-center">
          {t.skills.categories.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              data-testid={`container-service-group-${idx}`}
              className="w-full"
            >
              <h3 className="text-base font-bold mb-6 text-foreground border-b border-border pb-4 whitespace-nowrap">{group.category}</h3>
              <ul className="space-y-4">
                {group.items.map((item) => (
                  <li key={item} className="text-muted-foreground font-mono text-sm tracking-tight flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full inline-block mt-1.5 shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
