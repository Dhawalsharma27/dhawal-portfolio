import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export default function Contact() {
  return (
    <section className="relative py-32 bg-card/40 border-t border-border/50 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-[500px] bg-primary/5 rounded-full blur-[150px] translate-y-1/2 pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 max-w-5xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-8"
          >
            <div>
              <span className="font-mono text-sm tracking-widest text-primary uppercase mb-4 block">What's Next?</span>
              <h2 className="text-5xl md:text-7xl font-serif font-bold leading-tight">
                Let's build <br/> <span className="italic text-secondary">something.</span>
              </h2>
            </div>
            
            <p className="text-xl text-muted-foreground font-light max-w-md leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Let's explore how data and design can solve your next big challenge.
            </p>
            
            <a href="https://wa.me/918817042925" target="_blank" rel="noopener noreferrer" data-testid="link-whatsapp" className="group inline-flex items-center justify-center gap-3 bg-foreground text-background px-8 py-4 rounded-full font-medium tracking-wide w-fit hover:bg-primary transition-colors duration-300">
              <SiWhatsapp className="w-5 h-5" />
              Start a conversation
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-6 border-l border-border/50 pl-8 md:pl-16 py-8"
          >
            <div className="flex flex-col gap-2">
              <h3 className="font-serif text-xl font-semibold">Connect</h3>
              <div className="flex flex-col gap-4 mt-4">
                <a href="mailto:dhawals425@gmail.com" data-testid="link-email" className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors group">
                  <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:border-primary transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="font-light tracking-wide">dhawals425@gmail.com</span>
                </a>
                <a href="https://www.linkedin.com/in/dhawal-sharma-8b041b322/" target="_blank" rel="noopener noreferrer" data-testid="link-linkedin" className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors group">
                  <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:border-secondary transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <span className="font-light tracking-wide">Dhawal Sharma — LinkedIn</span>
                </a>
                <a href="https://github.com/Dhawalsharma27" target="_blank" rel="noopener noreferrer" data-testid="link-github" className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors group">
                  <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:border-accent transition-colors">
                    <Github className="w-4 h-4" />
                  </div>
                  <span className="font-light tracking-wide">github.com/Dhawalsharma27</span>
                </a>
              </div>
            </div>

            <div className="mt-12">
              <p className="text-xs font-mono text-muted-foreground/60 uppercase tracking-widest">
                © {new Date().getFullYear()} Dhawal Sharma. Built with passion.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
