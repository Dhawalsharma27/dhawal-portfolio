import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="relative py-32 bg-card/30">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
          <div className="md:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="sticky top-32"
            >
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-foreground">
                Driven by <br/>
                <span className="italic text-primary">curiosity.</span>
              </h2>
              <p className="mt-6 font-mono text-sm text-muted-foreground uppercase tracking-widest">
                Rungta College of Engineering & Technology
              </p>
            </motion.div>
          </div>
          
          <div className="md:col-span-7 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="prose prose-lg dark:prose-invert prose-p:text-muted-foreground prose-p:leading-relaxed"
            >
              <p className="text-xl md:text-2xl text-foreground font-light mb-8">
                I believe that engineering is a craft. It's not just about writing code; it's about translating complex problems into elegant, human-centered solutions.
              </p>
              <p>
                Currently pursuing my degree in Computer Science, my focus is laser-targeted on Artificial Intelligence and Machine Learning. I am deeply interested in how data can be leveraged to create predictive models that solve tangible, real-world issues—especially in critical sectors like healthcare.
              </p>
              <p>
                I don't just study algorithms; I build systems. My workspace is a blend of Jupyter notebooks, React components, and endless curiosity. I strive to build products that feel alive and purposeful.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8 p-8 border border-border/50 bg-background/50 rounded-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-secondary" />
              <h3 className="font-serif text-2xl font-semibold mb-2">The Mission</h3>
              <p className="text-muted-foreground">
                To bridge the gap between cutting-edge AI research and accessible, everyday applications that improve human lives.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
