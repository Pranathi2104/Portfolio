import { ArrowDown, Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative bg-hero-pattern overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      </div>

      <div className="container-custom relative z-10 pt-20">
        <div className="text-center max-w-3xl mx-auto">
          <div className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              👋 Welcome to my portfolio
            </span>
          </div>

          <h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            Hi, I'm{" "}
            <span className="text-gradient">Mamidi Pranathi</span>
          </h1>

          <p 
            className="text-xl md:text-2xl text-muted-foreground mb-4 animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            AI/ML Engineering Student & Web Developer
          </p>

          <p 
            className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            Passionate about building intelligent systems and beautiful web experiences. 
            Currently pursuing B.Tech in AI & ML at IARE, Hyderabad.
          </p>

          <div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in"
            style={{ animationDelay: "0.5s" }}
          >
            <Button size="lg" className="bg-gradient-primary hover:opacity-90 gap-2 animate-pulse-glow">
              <Download size={18} />
              Download Resume
            </Button>
            <Button size="lg" variant="outline" className="gap-2" asChild>
              <a href="#contact">
                <Mail size={18} />
                Contact Me
              </a>
            </Button>
          </div>

          <div 
            className="mt-16 animate-fade-in"
            style={{ animationDelay: "0.6s" }}
          >
            <a
              href="#about"
              className="inline-flex flex-col items-center text-muted-foreground hover:text-primary transition-colors"
            >
              <span className="text-sm mb-2">Scroll Down</span>
              <ArrowDown className="animate-bounce" size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
