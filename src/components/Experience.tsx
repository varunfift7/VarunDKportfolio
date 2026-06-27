import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Calendar, MapPin, Award, ChevronDown, Briefcase, Code, Brain } from "lucide-react";
import { useState } from "react";
import intrnforteCertificate from "@/assets/intrnforte-certificate.png";

const experiences = [
  {
    title: "Python Web Developer Intern",
    company: "Dhee Coding Lab",
    period: "Jan 2026 - Jul 2026",
    location: "Bangalore | Offline",
    icon: Code,
    description:
      "Gained hands-on experience in Python programming and web development. Worked on building dynamic web applications, managing databases, and learning modern development practices.",
    achievements: [
      "Learned Python fundamentals, control flow, functions, and Object-Oriented Programming concepts",
      "Built responsive web pages using HTML, CSS, and JavaScript",
      "Developed frontend applications using React.js",
      "Built backend systems using Django and integrated them with databases using SQL",
      "Practiced basic DevOps workflows and debugging techniques for application development",
    ],
    technologies: [
      "Python", "HTML", "CSS", "JavaScript", "React.js", "Django", "SQL", "DevOps Basics", "OOP",
    ],
    certificate: null,
  },
  {
    title: "Data Science Intern",
    company: "IntronForte",
    period: "Aug 2025 - Oct 2025",
    location: "Remote",
    icon: Brain,
    description:
      "Gained hands-on experience in Machine Learning, Data Science, and Generative AI. Worked extensively with data preprocessing, analysis, and visualization to build AI-powered solutions.",
    achievements: [
      "Worked with data preprocessing, analysis, and visualization techniques",
      "Built AI-powered solutions using Python, Pandas, NumPy, and Scikit-learn",
      "Implemented Generative AI solutions using OpenAI APIs",
      "Developed machine learning models for real-world applications",
    ],
    technologies: [
      "Python", "Pandas", "NumPy", "Scikit-learn", "OpenAI APIs", "Data Visualization", "Machine Learning", "Generative AI",
    ],
    certificate: intrnforteCertificate,
  },
];

export const Experience = () => {
  const [openCertificates, setOpenCertificates] = useState<Record<number, boolean>>({});

  const toggleCertificate = (index: number) => {
    setOpenCertificates((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <section id="experience" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Briefcase className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Career Journey</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Building real-world solutions through internships in Data Science, AI & Web Development
          </p>
        </div>

        <div className="relative">
          {/* Timeline line with gradient */}
          <div className="absolute left-[27px] top-0 bottom-0 w-[3px] bg-gradient-to-b from-primary via-accent to-primary/20 hidden md:block rounded-full"></div>

          <div className="space-y-10">
            {experiences.map((exp, index) => {
              const IconComponent = exp.icon;
              return (
                <div key={index} className="relative group">
                  {/* Timeline dot */}
                  <div className="hidden md:flex absolute left-0 top-8 w-14 h-14 items-center justify-center z-10">
                    <div className="w-14 h-14 rounded-full bg-background border-[3px] border-primary flex items-center justify-center shadow-[0_0_20px_hsl(180_98%_31%/0.3)] group-hover:shadow-[0_0_30px_hsl(180_98%_31%/0.5)] transition-shadow duration-500">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                  </div>

                  <Card className="bg-card border border-border/50 hover:border-primary/40 transition-all duration-500 md:ml-24 overflow-hidden group-hover:shadow-[0_0_40px_hsl(180_98%_31%/0.08)]">
                    {/* Top accent bar */}
                    <div className="h-1 w-full bg-gradient-to-r from-primary via-accent to-primary"></div>
                    
                    <CardContent className="p-8">
                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:items-start justify-between mb-6 gap-4">
                          <div>
                            <div className="flex items-center gap-3 mb-1">
                              <div className="md:hidden w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                <IconComponent className="w-5 h-5 text-primary" />
                              </div>
                              <h3 className="text-2xl font-bold text-gradient">{exp.title}</h3>
                            </div>
                            <p className="text-lg font-semibold text-foreground/90 md:ml-0 ml-[52px]">{exp.company}</p>
                          </div>
                          <div className="flex flex-col md:items-end gap-2 ml-[52px] md:ml-0">
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
                              <Calendar className="w-3.5 h-3.5" />
                              <span>{exp.period}</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground text-sm">
                              <MapPin className="w-3.5 h-3.5" />
                              <span>{exp.location}</span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-6">
                          <p className="text-muted-foreground leading-relaxed border-l-2 border-primary/30 pl-4">
                            {exp.description}
                          </p>

                          <div>
                            <h4 className="font-semibold mb-4 flex items-center gap-2">
                              <Award className="w-4 h-4 text-[hsl(var(--achievement-gold))]" />
                              Key Responsibilities & Achievements
                            </h4>
                            <ul className="space-y-3 text-muted-foreground">
                              {exp.achievements.map((item, i) => (
                                <li key={i} className="flex items-start gap-3 group/item">
                                  <span className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center mt-0.5 flex-shrink-0 text-xs font-bold text-primary group-hover/item:bg-primary/20 transition-colors">
                                    {i + 1}
                                  </span>
                                  <span className="leading-relaxed">{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="font-semibold mb-4">Technologies Used</h4>
                            <div className="flex flex-wrap gap-2">
                              {exp.technologies.map((tech, i) => (
                                <Badge
                                  key={i}
                                  variant="secondary"
                                  className="bg-secondary hover:bg-primary/20 hover:text-primary border border-border/50 hover:border-primary/30 transition-all duration-300 cursor-default"
                                >
                                  {tech}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          {exp.certificate && (
                            <Collapsible
                              open={openCertificates[index]}
                              onOpenChange={() => toggleCertificate(index)}
                              className="mt-6"
                            >
                              <CollapsibleTrigger asChild>
                                <Button variant="outline" className="w-full sm:w-auto border-primary/30 hover:bg-primary/10 hover:text-primary hover:border-primary/50 transition-all duration-300">
                                  <Award className="w-4 h-4 mr-2" />
                                  {openCertificates[index] ? "Hide Certificate" : "View Certificate"}
                                  <ChevronDown
                                    className={`w-4 h-4 ml-2 transition-transform duration-300 ${openCertificates[index] ? "rotate-180" : ""}`}
                                  />
                                </Button>
                              </CollapsibleTrigger>
                              <CollapsibleContent className="mt-4 animate-accordion-down">
                                <div className="rounded-lg overflow-hidden border border-primary/20 shadow-[0_0_30px_hsl(180_98%_31%/0.1)] animate-fade-in">
                                  <img
                                    src={exp.certificate}
                                    alt={`${exp.company} Internship Certificate - Varun Dk`}
                                    className="w-full h-auto"
                                  />
                                </div>
                              </CollapsibleContent>
                            </Collapsible>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
