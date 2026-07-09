import { motion } from "framer-motion";

const milestones = [
  {
    year: "2024 — PRESENT",
    role: "Enterprise Systems Division",
    company: "BITflow",
    description: "Expanding into larger enterprise clients with multi-department system integrations, handling 100k+ daily transactions and complex approval workflows across distributed teams."
  },
  {
    year: "2022 — 2024",
    role: "Digitalization Practice",
    company: "BITflow",
    description: "Launched our digitalization practice, helping mid-size businesses eliminate paper-based processes entirely. Delivered over 20 end-to-end migrations from legacy tools and manual workflows to fully digital systems."
  },
  {
    year: "2019 — 2022",
    role: "Founding & Early Clients",
    company: "BITflow",
    description: "Founded BITflow with a focus on small and medium businesses that were underserved by off-the-shelf software. Delivered our first custom ERP for a regional logistics company and haven't looked back."
  }
];

const industries = [
  "Logistics & Supply Chain",
  "Manufacturing",
  "Retail & Distribution",
  "Professional Services",
  "Healthcare Administration",
  "Construction & Real Estate",
];

export default function Experience() {
  return (
    <section id="experience" className="py-32 px-6 md:px-12 lg:px-24 bg-card border-t border-border">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <span className="text-primary tracking-[0.2em] text-sm uppercase mb-4 block font-mono" data-testid="text-experience-subtitle">Our Journey</span>
          <h2 className="text-4xl md:text-6xl font-bold" data-testid="text-experience-heading">How we got here.</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-7 space-y-16">
            {milestones.map((milestone, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group border-l-2 border-border hover:border-primary pl-6 transition-colors"
                data-testid={`container-milestone-${idx}`}
              >
                <span className="font-mono text-sm tracking-widest text-muted-foreground group-hover:text-primary transition-colors block mb-3">{milestone.year}</span>
                <h3 className="text-2xl font-bold mb-1 font-serif">{milestone.role}</h3>
                <h4 className="text-lg text-primary mb-4">{milestone.company}</h4>
                <p className="text-muted-foreground leading-relaxed">
                  {milestone.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="sticky top-32 bg-background border border-border p-8"
              data-testid="container-industries"
            >
              <h3 className="text-sm font-mono tracking-widest uppercase text-muted-foreground mb-8">Industries We Serve</h3>
              <ul className="space-y-4">
                {industries.map((industry, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-foreground" data-testid={`item-industry-${idx}`}>
                    <span className="w-1.5 h-1.5 bg-primary rounded-full shrink-0"></span>
                    <span className="font-mono text-sm">{industry}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
