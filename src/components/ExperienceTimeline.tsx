import { motion } from "framer-motion";

const experiences = [
  {
    year: "2026 – Present",
    role: "Associate Software Developer",
    company: "IMCS Group",
    description: "Working on **cross-platform mobile applications** using **Flutter**, building scalable Android/iOS features. Focused on **clean architecture, smooth UI/UX, and performance optimization**, while integrating backend APIs and maintaining production-ready code.",
  },
  {
    year: "2025",
    role: "Software Developer Intern",
    company: "IMCS Group",
    description: "Contributed to **mobile and backend modules** for internal projects using Flutter and Java Spring Boot. Gained hands-on experience in **Android development, UI design, and API integration**, while collaborating with the team to deliver efficient solutions.",
  },
];
const ExperienceTimeline = () => {
  return (
    <section id="experience" className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-primary mb-4 block">// experience</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
            Career <span className="gradient-text">Journey</span>
          </h2>
        </motion.div>

        <div className="max-w-2xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-accent/30 to-transparent" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.year}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: i * 0.1 }}
              className={`relative mb-12 pl-16 md:pl-0 ${
                i % 2 === 0 ? "md:pr-[55%]" : "md:pl-[55%]"
              }`}
            >
              {/* Node */}
              <motion.div
                whileInView={{ scale: [0, 1.3, 1] }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.3 }}
                className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary glow-primary z-10"
              />

              <div className="glass rounded-2xl p-6 hover:neon-border transition-all duration-500">
                <span className="text-xs font-mono text-primary">{exp.year}</span>
                <h3 className="text-lg font-bold text-foreground mt-1">{exp.role}</h3>
                <p className="text-sm text-accent font-medium">{exp.company}</p>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;
