import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { SiGithub } from "react-icons/si";

const projects = [
  {
    title: "Heart Disease Detection",
    category: "Machine Learning",
    description: "An intelligent predictive model utilizing advanced ML algorithms to detect early signs of heart disease based on clinical parameters.",
    image: "/images/project-heart.png",
    tags: ["Python", "Scikit-Learn", "Data Science", "Healthcare"],
    color: "from-primary/20 to-transparent",
    github: "https://github.com/Dhawalsharma27/Heart-Disease-Detection",
    download: null
  },
  {
    title: "Real Estate Prophet",
    category: "Data Science",
    description: "A robust regression model analyzing complex urban datasets to predict property prices with high accuracy, helping users make informed investments.",
    image: "/images/project-realestate.png",
    tags: ["Python", "Pandas", "Regression Models", "Visualization"],
    color: "from-accent/20 to-transparent",
    github: "https://github.com/Dhawalsharma27/REAL-ESTATE-PRICE-PREDICTIONS-India-",
    download: null
  },
  {
    title: "Know Your Lappy",
    category: "Web Application",
    description: "A sleek, responsive web application that scrapes and aggregates laptop specifications, allowing users to make data-driven purchasing decisions.",
    image: "/images/project-laptops.png",
    tags: ["React", "Node.js", "Web Scraping", "UI/UX"],
    color: "from-secondary/20 to-transparent",
    github: "https://github.com/codewithharshit565/KNOW-YOUR-LAPTOP",
    download: null
  },
  {
    title: "Walmart Sales Dashboard",
    category: "Business Intelligence",
    description: "An interactive Power BI dashboard visualizing Walmart's sales performance through dynamic charts and graphs, enabling data-driven retail insights across regions and product categories.",
    image: "/images/project-walmart.png",
    tags: ["Power BI", "Data Analytics", "DAX", "Visualization"],
    color: "from-primary/20 to-transparent",
    github: null,
    download: { href: "/files/walmart-sales-dashboard.pbix", label: "Download .pbix" }
  }
];

export default function Projects() {
  return (
    <section className="relative py-32 bg-card/20">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-serif font-bold">
            Selected <br/> <span className="italic text-primary">Works.</span>
          </h2>
          <p className="max-w-sm text-muted-foreground font-light text-lg">
            A collection of models, applications, and experiments that explore the boundary between data and design.
          </p>
        </motion.div>

        <div className="flex flex-col gap-24">
          {projects.map((project, i) => (
            <motion.div 
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="group flex flex-col md:flex-row gap-8 md:gap-16 items-center"
            >
              <div className={`w-full md:w-3/5 aspect-[4/3] rounded-3xl overflow-hidden relative border border-border/50 shadow-lg`}>
                <div className={`absolute inset-0 bg-gradient-to-tr ${project.color} mix-blend-overlay z-10 transition-opacity duration-500 group-hover:opacity-0`} />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              
              <div className="w-full md:w-2/5 flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono tracking-widest text-muted-foreground uppercase">{project.category}</span>
                  <div className="h-[1px] flex-1 bg-border" />
                </div>
                
                <h3 className="text-3xl md:text-4xl font-serif font-semibold group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 text-xs font-mono bg-background border border-border rounded-full text-foreground/80">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="mt-4 flex flex-wrap gap-4">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`link-github-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
                      className="flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-foreground hover:text-primary transition-colors w-fit group/btn"
                    >
                      <SiGithub className="w-4 h-4" />
                      View on GitHub
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                    </a>
                  ) : null}
                  {project.download ? (
                    <a
                      href={project.download.href}
                      download
                      data-testid={`link-download-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
                      className="flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-foreground hover:text-primary transition-colors w-fit group/btn"
                    >
                      <Download className="w-4 h-4" />
                      {project.download.label}
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
