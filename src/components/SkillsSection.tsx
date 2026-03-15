import { motion } from "framer-motion";

const skills = [
  { name: "Java / Spring", percentage: 95 },
  { name: "React / TypeScript", percentage: 90 },
  { name: "Flutter / Dart", percentage: 85 },
  { name: "SQL / Database Design", percentage: 88 },
  { name: "DevOps / CI/CD", percentage: 80 },
  { name: "System Architecture", percentage: 85 },
];

const CircularProgress = ({ percentage, name, delay }: { percentage: number; name: string; delay: number }) => {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className="flex flex-col items-center gap-3"
    >
      <div className="relative w-28 h-28">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={radius} fill="none" stroke="hsl(217 19% 27% / 0.3)" strokeWidth="4" />
          <motion.circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: circumference - (percentage / 100) * circumference }}
            viewport={{ once: true }}
            transition={{ delay: delay + 0.3, duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(199 89% 48%)" />
              <stop offset="100%" stopColor="hsl(262 83% 58%)" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold text-foreground">{percentage}%</span>
        </div>
      </div>
      <span className="text-xs text-muted-foreground font-mono text-center">{name}</span>
    </motion.div>
  );
};

const SkillsSection = () => {
  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-primary mb-4 block">// skill_metrics</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
            Core <span className="gradient-text">Competencies</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 max-w-4xl mx-auto">
          {skills.map((skill, i) => (
            <CircularProgress key={skill.name} {...skill} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
