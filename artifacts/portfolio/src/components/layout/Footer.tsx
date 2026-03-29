import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background py-12 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm text-muted-foreground font-medium">
          © {new Date().getFullYear()} Elin Hynynen. Designed with care.
        </p>
        
        <div className="flex items-center gap-6">
          <a 
            href="https://www.behance.net/elinhynynen1/projects" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors flex items-center gap-1 group"
          >
            Behance
            <ArrowUpRight className="w-3 h-3 opacity-50 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a 
            href="https://linkedin.com/in/elin-hynynen-544306327" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors flex items-center gap-1 group"
          >
            LinkedIn
            <ArrowUpRight className="w-3 h-3 opacity-50 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </footer>
  );
}
