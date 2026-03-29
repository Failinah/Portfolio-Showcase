import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail, ArrowRight } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-32 md:py-48 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Decorative large circle */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-5xl md:text-7xl font-display font-medium mb-8 leading-tight">
            Let's Connect
          </h2>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-12 font-display max-w-2xl mx-auto leading-relaxed">
            Open to new opportunities, collaborations, and conversations about design that makes an impact.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 rounded-full h-14 px-8 text-lg font-medium group"
              asChild
            >
              <a href="mailto:ElinHynynen@hotmail.com" className="inline-flex items-center">
                <Mail className="mr-2 w-5 h-5" />
                Say Hello
              </a>
            </Button>
            
            <a 
              href="https://linkedin.com/in/elin-hynynen-544306327" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary-foreground/80 hover:text-white font-medium flex items-center gap-2 group transition-colors"
            >
              Find me on LinkedIn
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
