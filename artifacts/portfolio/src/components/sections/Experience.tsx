import { motion } from "framer-motion";

const experiences = [
  {
    id: 1,
    role: "UX/Product Designer",
    company: "Freelance & Various",
    period: "Recent Focus",
    description: "Executing end-to-end design processes including wireframing, prototyping, usability testing, and establishing scalable design systems for digital products."
  },
  {
    id: 2,
    role: "Team Leader & Visual Merchandiser",
    company: "H&M",
    period: "2013 – Present (Leave of Absence)",
    description: "Led visual merchandising, signage, and major campaign execution. Managed store identity, team leadership, and large-scale project implementations."
  },
  {
    id: 3,
    role: "Education in Aesthetics & Music",
    company: "Estetiska programmet",
    period: "Foundation",
    description: "Developed a strong foundation in aesthetics, creativity, and artistic expression which continues to inform my structural design sensibilities today."
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24 text-center max-w-2xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-display font-medium text-foreground mb-6">Experience</h2>
          <p className="text-muted-foreground text-lg">A decade of bridging visual communication, user experience, and team leadership.</p>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-8 top-2 bottom-2 w-px bg-border/60"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div 
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative pl-8 md:pl-24"
              >
                {/* Timeline Dot */}
                <div className="absolute left-[-4px] md:left-[28px] top-2 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-white"></div>
                
                <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 mb-2">
                  <h3 className="text-2xl font-display font-medium text-foreground">{exp.role}</h3>
                  <span className="text-primary font-medium hidden md:block">—</span>
                  <span className="text-lg text-muted-foreground">{exp.company}</span>
                </div>
                
                <div className="inline-block px-3 py-1 mb-4 rounded bg-secondary text-secondary-foreground text-sm font-medium">
                  {exp.period}
                </div>
                
                <p className="text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-16 text-center"
          >
            <p className="text-muted-foreground italic text-sm">
              *Several additional roles and extensive history available on <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline underline-offset-4">LinkedIn</a>.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
