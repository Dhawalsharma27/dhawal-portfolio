import { motion } from "framer-motion";

const skills = [
  { category: "Languages", items: ["Python", "JavaScript / TypeScript", "SQL", "C++"] },
  { category: "Machine Learning", items: ["Scikit-Learn", "Pandas", "NumPy", "TensorFlow", "Data Visualization"] },
  { category: "Web Development", items: ["React", "Node.js", "Express", "Tailwind CSS", "Framer Motion"] },
  { category: "Domains", items: ["Healthcare AI", "Predictive Modeling", "Data Analysis", "Web Scraping"] }
];

export default function Skills() {
  return (
    <section className="py-32 relative bg-background">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-20"
        >
          <span className="font-mono text-sm tracking-widest text-primary uppercase mb-4">Toolkit</span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold">
            The <span className="italic text-secondary">Craft.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground font-light max-w-2xl">
            A blend of analytical rigor and creative engineering. I build models that understand data and interfaces that understand humans.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {skills.map((skillGroup, idx) => (
            <motion.div 
              key={skillGroup.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="flex flex-col gap-6 p-8 border border-border/40 rounded-2xl bg-card/10 hover:bg-card/30 transition-colors"
            >
              <h3 className="font-serif text-2xl font-semibold border-b border-border/50 pb-4">{skillGroup.category}</h3>
              <ul className="flex flex-col gap-3">
                {skillGroup.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                    <span className="font-light tracking-wide">{item}</span>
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
