import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const technologies = [
  { name: "Java", icon: "☕", color: "#f89820", description: "Enterprise-grade backend systems with Spring ecosystem." },
  { name: "Spring Boot", icon: "🍃", color: "#6db33f", description: "Rapid API development with production-ready microservices." },
  { name: "Flutter", icon: "📱", color: "#02569B", description: "Cross-platform mobile apps with beautiful native UIs." },
  { name: "React", icon: "⚛", color: "#61DAFB", description: "Interactive, component-based web applications and SPAs." },
  { name: "JavaScript", icon: "🟨", color: "#F7DF1E", description: "Frontend logic and dynamic web applications with modern JS frameworks." },
  { name: "Tailwind CSS", icon: "🎨", color: "#38B2AC", description: "Utility-first CSS for responsive and modern UI designs." },
  { name: "Firebase", icon: "🔥", color: "#FFCA28", description: "Realtime databases, authentication, and cloud functions for mobile & web." },
  { name: "MySQL", icon: "🗄", color: "#00758F", description: "Relational database design and query optimization." },
  { name: "Git", icon: "🔀", color: "#F05032", description: "Version control, branching strategies, and CI/CD pipelines." },
  { name: " Frontend System Design", icon: "⚙️", color: "#9B59B6", description: "Designing scalable, maintainable, and high-performance systems." },
];

const TechStackSection = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="tech" className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-primary mb-4 block">// tech_stack</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
            Technologies I <span className="gradient-text">Master</span>
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Tools, frameworks, and concepts I use to build scalable, performant systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              <motion.button
                onClick={() => setSelected(selected === i ? null : i)}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full p-6 rounded-3xl glass transition-all duration-300 text-left group ${
                  selected === i ? "neon-border" : "hover:border-primary/20"
                }`}
              >
                <div className="text-3xl mb-3">{tech.icon}</div>
                <h3 className="font-semibold text-foreground mb-1">{tech.name}</h3>
                <AnimatePresence>
                  {selected === i && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="text-xs text-muted-foreground mt-2"
                    >
                      {tech.description}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
