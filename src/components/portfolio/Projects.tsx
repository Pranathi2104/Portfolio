import { ExternalLink, Github, FolderOpen } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Amazon Clone",
    description:
      "A fully responsive e-commerce front-end UI replicating Amazon's design. Features product listings, navigation, and modern styling.",
    techStack: ["HTML5", "CSS3"],
    features: [
      "Responsive design for all devices",
      "Product grid layout",
      "Navigation and footer components",
      "Amazon-like UI/UX",
    ],
    github: "#",
    live: "#",
    image: "🛒",
  },
  {
    title: "Tic-Tac-Toe Game",
    description:
      "An interactive two-player Tic-Tac-Toe game with win detection, score tracking, and smooth animations.",
    techStack: ["HTML5", "CSS3", "JavaScript"],
    features: [
      "Two-player gameplay",
      "Win/draw detection algorithm",
      "Score tracking system",
      "Responsive UI",
    ],
    github: "#",
    live: "#",
    image: "🎮",
  },
  {
    title: "Lung Cancer Detection Model",
    description:
      "A deep learning model using EfficientNet-B7 architecture for detecting lung cancer from CT scan images with high accuracy.",
    techStack: ["Python", "EfficientNet-B7", "Deep Learning"],
    features: [
      "CT scan image analysis",
      "EfficientNet-B7 architecture",
      "High accuracy detection",
      "Medical imaging application",
    ],
    github: "#",
    live: "#",
    image: "🫁",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A selection of projects showcasing my skills in web development and AI/ML.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-fade-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Project Header with Icon */}
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center text-2xl">
                    {project.image}
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={project.github}
                      className="p-2 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors"
                      aria-label="View on GitHub"
                    >
                      <Github size={18} />
                    </a>
                    <a
                      href={project.live}
                      className="p-2 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors"
                      aria-label="View live demo"
                    >
                      <ExternalLink size={18} />
                    </a>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pb-4">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Features */}
                <div className="space-y-1.5 mb-4">
                  {project.features.slice(0, 3).map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <FolderOpen size={12} className="text-primary flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="pt-0">
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="text-xs hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardFooter>

              {/* Hover gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
