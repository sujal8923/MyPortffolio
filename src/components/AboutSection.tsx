import { motion } from "framer-motion";

const AboutSection = () => (
  <section id="about" className="py-32 relative">
    <div className="container mx-auto px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="text-xs font-mono text-primary mb-4 block">// about_me</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">
            Crafting <span className="gradient-text">Digital</span>
            <br />Experiences
          </h2>
          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <p>
             Turning ideas into scalable, user-friendly software.
I’m currently an Associate Software Developer at IMCS Group, where I transitioned from an intern role, contributing to as an associate software developer and cross-platform projects. I focus on clean architecture, efficient backend systems, and interactive frontends, delivering solutions that are both maintainable and intuitive.
            </p>
            <p>
              From microservice backends handling millions of transactions to cross-platform 
              mobile apps, I bring a systems-thinking approach to every project.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: 0.2 }}
          className="grid grid-cols-2 gap-4"
        >
          {[
            { value: "99.9%", label: "Uptime Architecture" },
            { value: "120ms", label: "Avg Response Time" },
            { value: "30+", label: "Projects Delivered" },
            { value: "1M+", label: "Users Served" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.03 }}
              className="glass rounded-2xl p-5 text-center hover:neon-border transition-all duration-500"
            >
              <div className="text-2xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;
