import { GraduationCap, Target, Users, Lightbulb, Brain, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const education = [
  {
    degree: "B.Tech in AI & ML",
    institution: "Institute of Aeronautical Engineering (IARE)",
    location: "Hyderabad",
    period: "2022 - 2026",
    grade: "CGPA: 8.0",
    current: true,
  },
  {
    degree: "Intermediate (MPC)",
    institution: "SR Junior College",
    location: "Warangal",
    period: "2020 - 2022",
    grade: "98.9%",
    current: false,
  },
  {
    degree: "SSC",
    institution: "Rishi High School",
    location: "Warangal",
    period: "2019 - 2020",
    grade: "GPA: 10",
    current: false,
  },
];

const softSkills = [
  { icon: Users, label: "Team Collaboration" },
  { icon: Lightbulb, label: "Problem Solving" },
  { icon: Brain, label: "Critical Thinking" },
  { icon: Heart, label: "Adaptability" },
  { icon: Target, label: "Goal-Oriented" },
];

const About = () => {
  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A passionate learner exploring the intersection of artificial intelligence and web development.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education Timeline */}
          <div className="animate-slide-in-left" style={{ animationDelay: "0.2s" }}>
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <GraduationCap className="text-primary" />
              Education
            </h3>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <Card 
                  key={index} 
                  className={`relative overflow-hidden transition-all duration-300 hover:shadow-lg ${
                    edu.current ? "border-primary/50" : ""
                  }`}
                >
                  {edu.current && (
                    <div className="absolute top-0 right-0 bg-gradient-primary text-primary-foreground text-xs px-3 py-1 rounded-bl-lg">
                      Current
                    </div>
                  )}
                  <CardContent className="p-5">
                    <h4 className="font-semibold text-lg">{edu.degree}</h4>
                    <p className="text-primary font-medium">{edu.institution}</p>
                    <div className="flex flex-wrap gap-2 mt-2 text-sm text-muted-foreground">
                      <span>{edu.location}</span>
                      <span>•</span>
                      <span>{edu.period}</span>
                      <span>•</span>
                      <span className="text-primary font-medium">{edu.grade}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Career Interests & Soft Skills */}
          <div className="animate-slide-in-right" style={{ animationDelay: "0.3s" }}>
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Target className="text-primary" />
              Career Interests
            </h3>
            <Card className="mb-8">
              <CardContent className="p-5">
                <p className="text-muted-foreground leading-relaxed">
                  I'm deeply interested in leveraging <span className="text-primary font-medium">Artificial Intelligence</span> and{" "}
                  <span className="text-primary font-medium">Machine Learning</span> to solve real-world problems. 
                  My goal is to contribute to innovative projects that combine cutting-edge AI technologies with 
                  intuitive user experiences in the software industry.
                </p>
              </CardContent>
            </Card>

            <h3 className="text-xl font-semibold mb-6">Soft Skills</h3>
            <div className="flex flex-wrap gap-3">
              {softSkills.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
                >
                  <skill.icon size={16} className="text-primary" />
                  <span className="text-sm font-medium">{skill.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
