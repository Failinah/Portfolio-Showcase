import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "TimeTrip GO",
    objectPosition: "top",
    description: "A time travel app that transforms complex technology into a safe and inspiring user experience. UX/UI case study with core focus on information design and UX writing. Received a Pass with Distinction (VG).",
    tags: ["UX/UI Design", "UX Writing", "iOS/Android", "Case Study"],
    image: "proj-timetrip.png",
    href: "https://www.behance.net/gallery/242542819/TimeTrip-GO"
  },
  {
    id: 2,
    title: "Prototyping for Backpack Studios",
    objectPosition: "top",
    description: "Backpack Studios is a startup focused on digital wellbeing for children aged 7–12. Designed an app that helps children learn to regulate their own screen time in a playful and educational way, while giving parents a clear and safe overview — without having to be 'the bad guy'.",
    tags: ["UI/UX", "Mobile App", "Prototyping", "Children", "Figma"],
    image: "proj-backpack.png",
    href: "https://www.behance.net/gallery/238971139/Prototyping-for-Backpack-studios"
  },
  {
    id: 3,
    title: "ReSeat Scandinavian Furniture",
    objectPosition: "top",
    description: "Visual identity and e-commerce UX design for ReSeat — a fictional sustainable design brand selling handcrafted furniture made from 75–100% recycled materials. Goal: communicate Scandinavian warmth, sustainability, and craftsmanship through a clean digital experience.",
    tags: ["UI/UX", "Web Design", "Visual Identity", "E-commerce", "Figma"],
    image: "proj-reseat.png",
    href: "https://www.behance.net/gallery/227039757/ReSeat-Scandinavian-Furniture"
  },
  {
    id: 4,
    title: "UX Research for Ergostone",
    description: "A group UX research project conducted at Stockholm Technical Institute (winter 2024–2025) for Ergostone, a real company manufacturing premium heating pads. Delivered actionable insights on how to better reach their customer base, plus an independent high-fidelity wireframe prototype.",
    tags: ["UX Research", "UI/UX", "Figma", "Wireframing", "Web Design"],
    image: "proj-ergostone.png",
    href: "https://www.behance.net/gallery/225444137/UX-Research-for-Ergostone"
  },
  {
    id: 5,
    title: "WoW Chronicles vol 1–3 Webdesign",
    objectPosition: "top",
    description: "A non-commercial, fan-made web design concept for the World of Warcraft Chronicles book series. An immersive digital experience that brings epic storytelling to life through Blizzard's striking artwork and intuitive user experience.",
    tags: ["Web Design", "UI/UX", "Landing Page", "Figma", "Fantasy"],
    image: "proj-wow.png",
    href: "https://www.behance.net/gallery/224593825/WoW-Chronicles-vol-1-3-Webdesign"
  },
  {
    id: 6,
    title: "The PLANT: App — A School Project",
    description: "\"All your plant-based needs, for free!\" A collaborative school project from the Interaction Design course at Stockholm Technical Institute. Designed a free app covering all plant-based needs — from plant identification to care schedules and a community marketplace.",
    tags: ["Interaction Design", "UI/UX", "App Design", "Figma", "Brand Design"],
    image: "proj-plant.png",
    href: "https://www.behance.net/gallery/219128697/The-PLANT-App-A-School-Projekt"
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
              href={project.href}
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
                  style={{ objectPosition: (project as any).objectPosition ?? "center" }}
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
