import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Github, Linkedin, Twitter, Mail } from "lucide-react";

const ContactSection = () => {
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

    // Replace YOUR_EMAIL_HERE with your actual email
   window.location.href = `mailto:sujalroy1822@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-32 relative">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-primary mb-4 block">// get_in_touch</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
            Let's Build <span className="gradient-text">Together</span>
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Have a project in mind? Let's discuss how we can bring it to life.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: 0.2 }}
          className="max-w-lg mx-auto"
        >
          <div className="glass rounded-3xl p-8 shadow-deep">
            <form className="space-y-6" onSubmit={handleSubmit}>
              {[
                { name: "name", label: "Name", type: "text" },
                { name: "email", label: "Email", type: "email" },
              ].map((field) => (
                <div key={field.name} className="relative">
                  <motion.label
                    animate={{
                      y: focused === field.name ? -24 : 0,
                      scale: focused === field.name ? 0.85 : 1,
                      color: focused === field.name ? "hsl(199 89% 48%)" : "hsl(215 20% 55%)",
                    }}
                    className="absolute left-4 top-3 text-sm origin-left pointer-events-none transition-all"
                  >
                    {field.label}
                  </motion.label>
                  <input
                    name={field.name}
                    type={field.type}
                    onFocus={() => setFocused(field.name)}
                    onBlur={(e) => !e.target.value && setFocused(null)}
                    className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all duration-300"
                  />
                </div>
              ))}

              <div className="relative">
                <motion.label
                  animate={{
                    y: focused === "message" ? -24 : 0,
                    scale: focused === "message" ? 0.85 : 1,
                    color: focused === "message" ? "hsl(199 89% 48%)" : "hsl(215 20% 55%)",
                  }}
                  className="absolute left-4 top-3 text-sm origin-left pointer-events-none"
                >
                  Message
                </motion.label>
                <textarea
                  name="message"
                  rows={4}
                  onFocus={() => setFocused("message")}
                  onBlur={(e) => !e.target.value && setFocused(null)}
                  className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all duration-300 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium bg-primary text-primary-foreground hover:shadow-[0_0_30px_hsl(199_89%_48%/0.4)] transition-all duration-300 hover:scale-[1.01] active:scale-[0.99]"
              >
                <Send size={16} /> Send Message
              </button>
            </form>

            <div className="flex justify-center gap-4 mt-8 pt-6 border-t border-border/50">
              {[
                { icon: Github, label: "GitHub" },
                { icon: Linkedin, label: "LinkedIn" },
                { icon: Twitter, label: "Twitter" },
                { icon: Mail, label: "Email" },
              ].map(({ icon: Icon, label }) => (
                <motion.button
                  key={label}
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 rounded-xl glass hover:neon-border transition-all duration-300 text-muted-foreground hover:text-primary"
                  aria-label={label}
                >
                  <Icon size={18} />
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
