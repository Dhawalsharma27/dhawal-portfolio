import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import profilePhoto from "@assets/Gemini_Generated_Image_jany04jany04jany_1777292099878.png";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden pt-20 pb-32">
      {/* Background Image Parallax */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background z-10" />
        <img 
          src="/images/hero-bg.png" 
          alt="Abstract terracotta data visualization" 
          className="w-full h-full object-cover object-center opacity-40 mix-blend-screen"
        />
      </motion.div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 max-w-5xl">
        <div className="flex flex-col md:flex-row md:items-center gap-10 md:gap-16">
          {/* Profile Picture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex-shrink-0"
          >
            <div className="relative w-36 h-36 md:w-48 md:h-48">
              {/* Outer decorative ring */}
              <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-pulse" />
              <div className="absolute -inset-3 rounded-full border border-primary/10" />
              {/* Profile circle */}
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-primary/50 bg-card flex items-center justify-center shadow-xl shadow-primary/10">
                <img
                  src={profilePhoto}
                  alt="Dhawal Sharma"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>

          {/* Text Content */}
          <div className="flex flex-col items-start gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              <div className="h-[1px] w-12 bg-primary" />
              <span className="font-mono text-sm uppercase tracking-widest text-primary/80">CS Student & AI/ML Developer</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold tracking-tighter leading-[0.9] text-foreground"
            >
              Dhawal <br/>
              <span className="text-primary italic">Sharma.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl text-xl md:text-2xl text-muted-foreground font-light leading-relaxed mt-4"
            >
              Building real products that matter. Exploring the intersection of artificial intelligence, healthcare accessibility, and elegant engineering.
            </motion.p>
          </div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-muted-foreground"
      >
        <span className="font-mono text-xs uppercase tracking-widest">Scroll to explore</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
