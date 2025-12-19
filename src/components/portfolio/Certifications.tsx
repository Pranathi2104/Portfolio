import { Award, Calendar, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const certifications = [
  {
    title: "Java Programming Certification",
    platform: "Infosys Springboard",
    date: "2024",
    description:
      "Comprehensive certification covering Java fundamentals, OOP concepts, and advanced programming techniques.",
    skills: ["Java", "OOP", "Data Structures"],
    link: "#",
  },
  {
    title: "Data Analytics Job Simulation",
    platform: "Forage (Accenture)",
    date: "2024",
    description:
      "Hands-on simulation experience in data analytics, working on real-world business problems and data visualization.",
    skills: ["Data Analytics", "Business Intelligence", "Visualization"],
    link: "#",
  },
];

const Certifications = () => {
  return (
    <section id="certifications" className="section-padding bg-secondary/30">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">Certifications</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Professional certifications and training programs I've completed.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {certifications.map((cert, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden hover:shadow-xl transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Top gradient bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-primary" />

              <CardContent className="p-6 pt-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Award className="text-primary" size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
                        {cert.title}
                      </h3>
                      <a
                        href={cert.link}
                        className="text-muted-foreground hover:text-primary transition-colors"
                        aria-label="View certificate"
                      >
                        <ExternalLink size={18} />
                      </a>
                    </div>
                    <p className="text-primary font-medium text-sm mb-1">
                      {cert.platform}
                    </p>
                    <p className="text-muted-foreground text-xs flex items-center gap-1 mb-3">
                      <Calendar size={12} />
                      {cert.date}
                    </p>
                    <p className="text-muted-foreground text-sm mb-4">
                      {cert.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {cert.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
