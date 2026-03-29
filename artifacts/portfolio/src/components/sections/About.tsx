import { motion } from "framer-motion";
import { Search, Layers, Users } from "lucide-react";

const values = [
  {
    icon: <Search className="w-6 h-6 text-primary" />,
    title: "Research-led",
    description: "I start with understanding people before touching pixels. Empathy drives every decision."
  },
  {
    icon: <Layers className="w-6 h-6 text-primary" />,
    title: "Systems thinker",
    description: "I build design systems that scale with products, ensuring consistency and efficiency."
  },
  {
    icon: <Users className="w-6 h-6 text-primary" />,
    title: "Collaborator",
    description: "I work closely with devs, PMs, and stakeholders to bring cohesive visions to life."
  }
];

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-display font-medium text-foreground">About Me</h2>
          <div className="w-20 h-1 bg-primary mt-6"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 prose prose-lg prose-p:text-muted-foreground prose-p:leading-relaxed"
          >
            <p className="text-xl md:text-2xl font-display text-foreground leading-snug mb-8">
              With a background spanning visual merchandising, team leadership, and UX design, I bring a holistic perspective to designing products that are both beautiful and functional.
            </p>
            <p>
              I thrive in agile environments, love facilitating user research, and care deeply about inclusive, accessible design. My journey from retail spaces to digital spaces has taught me that great design is always about how you make the user feel.
            </p>
          </motion.div>

          <div className="lg:col-span-7 grid gap-8">
            {values.map((value, index) => (
              <motion.div 
                key={value.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.3 + (index * 0.1) }}
                className="flex items-start gap-6 p-6 rounded-2xl bg-background border border-border/50 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="p-3 bg-primary/10 rounded-xl shrink-0">
                  {value.icon}
                </div>
                <div>
                  <h3 className="text-xl font-display font-medium text-foreground mb-2">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
