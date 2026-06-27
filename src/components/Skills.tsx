import { Card, CardContent } from "@/components/ui/card";
import { Code, Globe, Settings, Award } from "lucide-react";

export const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code,
      skills: ["Python", "JavaScript"],
      color: "text-primary",
      glow: "from-primary/20 to-accent/10",
      iconBg: "bg-primary/10",
    },
    {
      title: "Web Development",
      icon: Globe,
      skills: ["HTML5", "CSS3", "JavaScript", "Node.js", "Flask", "Django"],
      color: "text-accent",
      glow: "from-accent/20 to-primary/10",
      iconBg: "bg-accent/10",
    },
    {
      title: "Tools & Technologies",
      icon: Settings,
      skills: ["VS Code", "PowerBI", "Jupyter Notebook", "Google Colab", "Git", "GitHub"],
      color: "text-achievement",
      glow: "from-achievement/20 to-primary/10",
      iconBg: "bg-achievement/10",
    },
    {
      title: "Certifications",
      icon: Award,
      skills: ["NPTEL - Python (Intermediate)", "Udemy - SQL"],
      color: "text-primary",
      glow: "from-primary/20 to-accent/20",
      iconBg: "bg-primary/10",
    },
  ];

  return (
    <section className="relative py-20 px-6 overflow-hidden">
      {/* Floating background glows */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Technical expertise and professional capabilities
          </p>
          <div className="mx-auto mt-4 h-1 w-24 bg-gradient-to-r from-primary to-accent rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Card
                key={index}
                className="group relative overflow-hidden bg-card/60 backdrop-blur-sm border-border/50 hover:border-primary/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 animate-fadeInUp"
                style={{ animationDelay: `${index * 120}ms`, animationFillMode: "both" }}
              >
                {/* Gradient hover overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />
                {/* Top accent line */}
                <div className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-primary via-accent to-primary transition-all duration-700" />

                <CardContent className="relative p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className={`p-3 rounded-xl ${category.iconBg} group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}
                    >
                      <IconComponent className={`w-6 h-6 ${category.color}`} />
                    </div>
                    <h3 className="text-xl font-bold group-hover:text-gradient transition-all duration-300">
                      {category.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 bg-secondary/80 border border-border/50 rounded-full text-sm font-medium hover:bg-gradient-to-r hover:from-primary/20 hover:to-accent/20 hover:border-primary/50 hover:text-primary hover:scale-105 hover:-translate-y-0.5 transition-all duration-300 cursor-default"
                        style={{ animationDelay: `${skillIndex * 60}ms` }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
