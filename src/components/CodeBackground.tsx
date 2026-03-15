import { motion } from "framer-motion";
import React from "react";

const codeLines = `
class Developer {
  name: string = "Sujal Saxena";
  role: string = "Flutter Developer";

  buildApps(): void {
    console.log("Building scalable apps 🚀");
  }
}

async function startCareer(): Promise<void> {
  await learn();
  await build();
  await deploy();
}

const techStack: string[] = ["Flutter", "Java", "Spring Boot", "React"];
`;

const CodeBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden opacity-[0.06] pointer-events-none z-0">
      <motion.pre
        initial={{ y: 0 }}
        animate={{ y: "-50%" }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="whitespace-pre text-primary font-mono text-xs md:text-sm leading-6"
      >
        {codeLines.repeat(12)}
      </motion.pre>
    </div>
  );
};

export default CodeBackground;
