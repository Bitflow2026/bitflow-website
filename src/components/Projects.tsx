import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import baytcomLogo from "@/assets/baytcom-logo.png";

export default function Projects() {
  const { t } = useLanguage();
  const project = t.projects.project;

  return (
    <section id="projects" className="py-32 px-6 md:px-12 lg:px-24 bg-white border-t border-border">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <span className="text-primary tracking-[0.2em] text-sm uppercase mb-4 block font-mono" data-testid="text-projects-subtitle">{t.projects.subtitle}</span>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6" data-testid="text-projects-heading">{t.projects.heading}</h2>
          <p
            className="text-muted-foreground font-mono text-sm tracking-wide max-w-2xl"
            data-testid="text-projects-smb"
            dangerouslySetInnerHTML={{ __html: t.projects.smb }}
          />
        </motion.div>

        <div className="space-y-32">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="group flex flex-col lg:flex-row gap-8 lg:gap-16 items-center"
            data-testid="container-project-01"
          >
            <div className="w-full lg:w-3/5 overflow-hidden bg-muted relative aspect-[4/3] shadow-lg group-hover:shadow-xl transition-all duration-500 flex items-center justify-center">
              <img
                src={baytcomLogo}
                alt="BaytCom logo"
                className="max-w-[70%] max-h-[70%] w-auto h-auto object-contain mx-auto opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                data-testid="img-project-01"
              />
            </div>

            <div className="w-full lg:w-2/5 flex flex-col justify-center">
              <h3 className="text-3xl md:text-4xl font-bold mb-4 font-serif text-foreground">{project.title}</h3>
              <div className="inline-flex items-center gap-2 mb-6">
                <span className="w-2 h-2 bg-primary rounded-full"></span>
                <span className="font-mono text-sm text-primary tracking-wide">{project.result}</span>
              </div>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                {project.description}
              </p>

              <ul className="flex flex-wrap gap-3 mb-10">
                {project.tags.map(tag => (
                  <li key={tag} className="border border-border px-3 py-1 text-xs font-mono tracking-wider text-muted-foreground uppercase">
                    {tag}
                  </li>
                ))}
              </ul>

              <div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-4 text-sm font-bold tracking-widest uppercase hover:text-primary transition-colors group/link text-foreground"
                  data-testid="link-project-01"
                >
                  {project.cta}
                  <span className="w-8 h-[1px] bg-current group-hover/link:w-12 transition-all duration-300"></span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
