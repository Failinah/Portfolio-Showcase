import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Design",
    skills: ["User Research", "Wireframing", "Prototyping", "Interaction Design", "Design Systems", "Usability Testing", "Agile / Scrum", "Service Design"]
  },
  {
    title: "Tools & Tech",
    skills: ["Figma", "HTML", "CSS", "JavaScript", "Windows", "Office Suite", "Driver B/B3"]
  },
  {
    title: "Languages",
    skills: ["Swedish (Native)", "English (Fluent)"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-display font-medium text-foreground">Skills & Tools</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {skillCategories.map((category, index) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-border/50 shadow-sm"
            >
              <h3 className="text-xl font-display font-medium text-foreground mb-6 pb-4 border-b border-border/50">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map(skill => (
                  <span 
                    key={skill} 
                    className="px-4 py-2 bg-secondary/50 text-foreground text-sm rounded-xl hover:bg-primary hover:text-primary-foreground transition-colors duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
