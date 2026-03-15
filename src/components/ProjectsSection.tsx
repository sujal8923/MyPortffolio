import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

// Import project images
import EventFlowImg from "./assets/Event.png";
import ECommerceImg from "./assets/ECommerce.png";

// Project data with image paths
const projects = [
  {
    title: "EventFlow – Full-Stack Event Management System",
    description:
      "Developed during my internship at IMCS Group, EventFlow is a full-stack event management platform supporting secure, role-based access for SuperAdmin, Admin, and User roles. Implemented features include event creation, registration handling, and user management. Focused on modular design, clean architecture, and secure authentication using Spring Boot, Spring Security, and MySQL. The frontend is built with React.js and Tailwind CSS for a responsive, modern UI.",
    tech: ["React.js", "Tailwind CSS", "Java", "Spring Boot", "Spring Security", "MySQL", "Flutter"],
    color: "from-primary/20 to-primary/5",
    image: EventFlowImg,
    codeLink: "https://github.com/sujal8923/E_COMMERCE_WEB_PAYMENT",
    viewLink: "https://ecommerceapp-cfb49.web.app/"
  },
  {
    title: "E-Commerce Website",
    description:
      "Future-Ecommerce is a modern, secure e-commerce platform built with React.js, Redux, Tailwind CSS, and Firebase. Designed for a seamless shopping experience, it integrates a secure payment gateway for fast, safe transactions. With real-time data sync and user authentication powered by Firebase, this platform ensures smooth and reliable service. The use of Flowbite enhances the UI for a clean, responsive design, making shopping easier than ever.",
    tech: ["React", "Firebase", "Redux Tool Kit"],
    color: "from-accent/20 to-accent/5",
    image: ECommerceImg,
    codeLink: "https://github.com/sujal8923/EventsManagement",
    viewLink: ""
  },
  // New Project 3
  {
    title: "Personal Portfolio Website",
    description:
      "A fully responsive personal portfolio showcasing projects, skills, and contact information. Built with React.js and Tailwind CSS with smooth animations and dark/light mode support. Designed to highlight professional experience and coding accomplishments with clean layouts.",
    tech: ["React.js", "Tailwind CSS", "Framer Motion"],
    color: "from-secondary/20 to-secondary/5",
    image: "https://placeholdpicsum.dev/photo/600/400?seed=portfolio",
    codeLink: "",
    viewLink: ""
  },
  // New Project 4
  {
    title: "TaskTracker App",
    description:
      "A productivity-focused task management web application allowing users to create, update, and delete to-dos. Features include filtering, responsive design, and local storage persistence. Built with a focus on clean UX and efficient state management.",
    tech: ["React", "Context API", "Local Storage"],
    color: "from-tertiary/20 to-tertiary/5",
    image: "https://placeholdpicsum.dev/photo/600/400?seed=tasktracker",
    codeLink: "",
    viewLink: ""
  }
];



const ProjectsSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

  return (
    <section id="projects" ref={containerRef} className="relative" style={{ height: "300vh" }}>
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="container mx-auto px-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <span className="text-xs font-mono text-primary mb-4 block">// featured_projects</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">
              Selected <span className="gradient-text">Work</span>
            </h2>
          </motion.div>
        </div>

        <motion.div style={{ x }} className="flex gap-8 pl-6 md:pl-[10vw]">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="flex-shrink-0 w-[85vw] md:w-[55vw] lg:w-[30vw]"
            >
              <div className="h-full rounded-3xl glass shadow-deep overflow-hidden group">
                {/* Project Image */}
                <div className={`aspect-video bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}>
                  <img src={project.image} alt={project.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="text-6xl font-bold text-foreground/5 font-mono">{`0${i + 1}`}</div>
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold tracking-tight mb-3 text-foreground">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t) => (
                      <span key={t} className="px-3 py-1 rounded-xl text-xs font-mono bg-primary/5 border border-primary/10 text-primary">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm glass hover:bg-foreground/5 transition-all duration-300 text-foreground">
                    <a className="w-[3vw]" href={project.codeLink}>
                    <div className="flex space-x-2">
   <Github  size={14} /> <h4>Code</h4>
                    </div>
                   
                    </a>
                    
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm bg-primary/10 text-primary hover:bg-primary/20 transition-all duration-300">
                    <a className="w-[3vw]" href={project.viewLink}>
                    <div className="flex space-x-2">
   <ExternalLink  size={14} /> <h4>View</h4>
                    </div>
                   
                    </a>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
