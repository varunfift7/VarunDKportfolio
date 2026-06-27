import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Calendar } from "lucide-react";

export const Projects = () => {
  const projects = [
    {
      title: "Deep Learning Based Exam Paper Evaluation System",
      timeline: "Apr 2025 - Sep 2025",
      description: "AI system to recognize handwritten exam papers using OCR with advanced features for multi-language support and accessibility.",
      features: [
        "EasyOCR with Tesseract fallback for accuracy",
        "Multi-language translation support",
        "Text-to-speech (gTTS) for accessibility",
        "Responsive web UI built with Flask"
      ],
      technologies: ["Python", "OCR", "EasyOCR", "Tesseract", "gTTS", "Flask", "Deep Learning"],
      type: "AI/ML"
    },
    {
      title: "Smart Health Monitoring & Appointment System",
      timeline: "Feb 2024 - Apr 2024",
      description: "Comprehensive web application for patient health tracking and doctor appointment management with automated features.",
      features: [
        "Responsive frontend (HTML5, CSS3, JavaScript)",
        "Flask/Django backend for data management",
        "Automated appointment reminders",
        "Health dashboard with analytics",
        "Medical report downloads"
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "Flask", "Django", "Python"],
      type: "Web Development"
    },
    {
      title: "Deepfake Video Detection using Hybrid CNN-RNN",
      timeline: "Sep 2024 - Dec 2024",
      description: "Developed a cutting-edge Deep Learning model to classify videos as REAL or FAKE to combat malicious AI-driven face-swaps.",
      features: [
        "Hybrid CNN-RNN architecture (EfficientNetB2 + GRU)",
        "Spatial feature extraction from video frames",
        "Temporal sequence analysis",
        "85% test accuracy on DFDC dataset",
        "High precision for identifying fake videos"
      ],
      technologies: ["Python", "Deep Learning", "CNN", "RNN", "EfficientNetB2", "GRU", "DFDC"],
      type: "AI/ML"
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case "AI/ML":
        return "bg-primary/10 text-primary";
      case "Web Development":
        return "bg-accent/10 text-accent";
      case "Hardware/AI":
        return "bg-achievement/10 text-achievement";
      default:
        return "bg-secondary";
    }
  };

  return (
    <section id="projects" className="py-20 px-6 bg-section">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <p className="text-xl text-muted-foreground">
            Showcase of my technical projects and innovations
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="bg-card hover:bg-card-hover transition-all duration-300 hover:scale-105 group">
              <CardContent className="p-6 h-full flex flex-col">
                <div className="space-y-4 flex-1">
                  <div className="flex items-start justify-between">
                    <Badge className={getTypeColor(project.type)}>
                      {project.type}
                    </Badge>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {project.timeline.split(' - ')[1]}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2 text-sm">Key Features:</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {project.features.slice(0, 3).map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2 text-sm">Technologies:</h4>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 4).map((tech, techIndex) => (
                        <Badge key={techIndex} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 4 && (
                        <Badge variant="outline" className="text-xs">
                          +{project.technologies.length - 4} more
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 mt-6 pt-4 border-t border-border">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Github className="w-3 h-3" />
                    Code
                  </Button>
                  <Button variant="glow" size="sm" className="flex-1">
                    <ExternalLink className="w-3 h-3" />
                    Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};