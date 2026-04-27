import { motion } from "framer-motion";
import { Presentation } from "lucide-react";

export default function Experience() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-serif font-bold">
            Real <span className="italic text-secondary">Impact.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-2 lg:order-1"
          >
            <div className="flex flex-col gap-6">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-secondary/30 bg-secondary/5 text-secondary text-sm font-mono tracking-wide w-fit">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                Startup Experience
              </div>
              
              <h3 className="text-3xl md:text-4xl font-serif font-semibold">GramCareAI</h3>
              <p className="text-xl text-primary font-light">AI-Powered Healthcare Platform</p>
              
              <div className="prose prose-lg dark:prose-invert text-muted-foreground mt-4">
                <p>
                  A visionary platform focused on accessibility and affordability in healthcare. 
                  We enable rapid doctor-patient connections, bridging the critical gap in 
                  medical access using artificial intelligence.
                </p>
                <p>
                  As a core contributor, I've helped architect and develop intelligent features 
                  that reduce friction in the patient journey, proving that powerful technology 
                  can also be profoundly humane and accessible to those who need it most.
                </p>
              </div>

              <a
                href="https://www.canva.com/design/DAGPu62kDf8/dMoF5eN3XMV4kEvxwt4zgg/edit?utm_content=DAGPu62kDf8&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-gramcareai-ppt"
                className="mt-2 inline-flex items-center gap-3 px-6 py-3 rounded-full bg-secondary/10 border border-secondary/30 text-secondary font-medium hover:bg-secondary/20 transition-colors w-fit group"
              >
                <Presentation className="w-4 h-4" />
                View Presentation
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4, type: "spring" }}
            className="order-1 lg:order-2 relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden border border-border shadow-2xl"
          >
            <img 
              src="/images/gramcare.png" 
              alt="GramCareAI Concept" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
