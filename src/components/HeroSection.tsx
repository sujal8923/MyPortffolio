import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Scene3D from "./Scene3D";
import Image from './assets/ME.jpeg';

const tagline = "Building scalable, modern, and immersive digital experiences.";

const HeroSection = () => {
  const [displayedText, setDisplayedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < tagline.length) {
        setDisplayedText(tagline.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 40);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const blink = setInterval(() => setShowCursor((p) => !p), 530);
    return () => clearInterval(blink);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <Scene3D />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/20 to-background/60 z-[1]" />

      <div className="relative z-10 container mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Left side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1], delay: 2 }}
          className="flex-1 max-w-xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2 }}
            className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 mb-6"
          >
            <span className="text-xs font-mono text-primary">Available for work</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.9] mb-4">
            <span className="text-foreground">Hi, I'm</span>
            <br />
            <span className="gradient-text">Sujal Saxena</span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.4 }}
            className="text-xl md:text-2xl text-muted-foreground font-light mb-6"
          >
            Software Developer
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.6 }}
            className="font-mono text-sm text-muted-foreground mb-8 h-12"
          >
            <span className="text-primary">{">"}</span>{" "}
            {displayedText}
            <span className={`inline-block w-2 h-4 bg-primary ml-1 align-middle ${showCursor ? "opacity-100" : "opacity-0"}`} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.8 }}
            className="flex gap-4"
          >
            <button
              onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
              className="px-6 py-3 rounded-2xl font-medium bg-primary text-primary-foreground hover:shadow-[0_0_30px_hsl(199_89%_48%/0.4)] transition-all duration-300 hover:scale-[1.02] active:scale-95"
            >
              View Projects
            </button>
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="px-6 py-3 rounded-2xl font-medium glass text-foreground hover:bg-foreground/5 transition-all duration-300"
            >
              Contact Me
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3 }}
            className="flex gap-8 mt-10"
          >
            {[
        
              { label: "Projects", value: "30+" },
              { label: "Uptime", value: "99.9%" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right side - profile placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1], delay: 2.2 }}
          className="flex-shrink-0 hidden lg:block"
        >
          <div className="relative animate-float">
            <div className="w-72 h-72 rounded-3xl glass neon-border overflow-hidden flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 rounded-2xl bg-primary/10 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-4xl gradient-text font-bold">A</span>
                </div>
                <img src={Image} alt=""/>
              </div>
            </div>
            {/* Glow effects */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-primary/20 to-accent/20 blur-xl -z-10" />
            <div className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-primary animate-pulse-glow" />
            <div className="absolute -bottom-2 -left-2 w-3 h-3 rounded-full bg-accent animate-pulse-glow" style={{ animationDelay: "1s" }} />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-muted-foreground font-mono">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-muted-foreground/30 flex items-start justify-center p-1"
        >
          <div className="w-1 h-2 rounded-full bg-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
