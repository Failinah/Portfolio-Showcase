import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "UX & Interaction Design",
    description: "End-to-end UX work bridging user needs with business goals. Comprehensive process from early wireframes to high-fidelity prototypes.",
    tags: ["UX Design", "Figma", "Usability Testing"],
    image: "proj-1.png"
  },
  {
    id: 2,
    title: "Service Design",
    description: "Mapping complex customer journeys and identifying key touchpoints to significantly improve overall service experiences.",
    tags: ["Service Design", "User Research", "Journey Mapping"],
    image: "proj-2.png"
  },
  {
    id: 3,
    title: "Design Systems",
    description: "Building scalable, consistent, and accessible component libraries that empower product teams to move faster.",
    tags: ["Design Systems", "Figma", "Frontend"],
    image: "proj-3.png"
  },
  {
    id: 4,
    title: "Visual Merchandising & Brand",
    description: "11 years leading visual identity, impactful store campaigns, and team execution at Clas Ohlson — from Sales Assistant to Team Leader.",
    tags: ["Visual Identity", "Leadership", "Campaigns"],
    image: "proj-4.png"
  }
];

export function Work() {
  return (
    <section id="work" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-medium text-foreground mb-4">Selected Work</h2>
            <p className="text-xl text-muted-foreground max-w-xl">Projects spanning UX design, service design, and visual communication.</p>
          </div>
          <a 
            href="https://www.behance.net/elinhynynen1/projects" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-colors"
          >
            View all on Behance
            <span className="p-2 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
          {projects.map((project, index) => (
            <motion.a
              href="https://www.behance.net/elinhynynen1/projects"
              target="_blank"
              rel="noopener noreferrer"
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="group block"
            >
              <div className="relative rounded-2xl overflow-hidden mb-6 aspect-[4/3] bg-secondary border border-border/50 shadow-sm group-hover:shadow-xl transition-all duration-500">
                <img 
                  src={`${import.meta.env.BASE_URL}images/${project.image}`} 
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 text-xs font-medium text-muted-foreground bg-white border border-border rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              
              <h3 className="text-2xl font-display font-medium text-foreground mb-3 group-hover:text-primary transition-colors flex items-center gap-2">
                {project.title}
                <ArrowUpRight className="w-5 h-5 opacity-0 -translate-y-2 -translate-x-2 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300" />
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {project.description}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
