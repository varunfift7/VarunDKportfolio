import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Award, BookOpen } from "lucide-react";

export const About = () => {
  const eduItems = [
    {
      title: "B.E, Information Science & Engineering",
      place: "GMIT",
      year: "Expected 2025",
      badge: "CGPA: 7.80",
      badgeColor: "from-primary/20 to-accent/20 text-primary border-primary/30",
    },
    {
      title: "PUC, PCM",
      place: "Mandaara PU College",
      year: "2022",
      badge: "77%",
      badgeColor: "from-accent/20 to-primary/20 text-accent border-accent/30",
    },
    {
      title: "SSLC",
      place: "Mandaara High School",
      year: "2020",
      badge: "76%",
      badgeColor: "from-achievement/20 to-primary/20 text-achievement border-achievement/30",
    },
  ];

  return (
    <section id="about" className="relative py-20 px-6 bg-section overflow-hidden">
      {/* Floating background shapes */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-10 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">About Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Final Year Undergraduate in Information Science & Engineering at GMIT.
            Passionate about AI, Data Science, Machine Learning, and Web Development.
          </p>
          <div className="mx-auto mt-4 h-1 w-24 bg-gradient-to-r from-primary to-accent rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { Icon: GraduationCap, title: "Education", text: "B.E in Information Science & Engineering", color: "text-primary", bg: "bg-primary/10", glow: "from-primary/20 to-accent/10" },
            { Icon: Award, title: "Hobbies", text: "Dance, listening to music", color: "text-achievement", bg: "bg-achievement/10", glow: "from-achievement/20 to-primary/10" },
            { Icon: BookOpen, title: "Learning", text: "Continuous skill development", color: "text-accent", bg: "bg-accent/10", glow: "from-accent/20 to-primary/10" },
          ].map(({ Icon, title, text, color, bg, glow }, i) => (
            <Card
              key={title}
              className="group relative overflow-hidden bg-card/60 backdrop-blur-sm border-border/50 hover:border-primary/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 animate-fadeInUp"
              style={{ animationDelay: `${i * 120}ms`, animationFillMode: "both" }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${glow} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-primary via-accent to-primary transition-all duration-700" />
              <CardContent className="relative p-6 text-center">
                <div className={`inline-flex p-4 rounded-2xl ${bg} mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}>
                  <Icon className={`w-10 h-10 ${color}`} />
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-gradient transition-all duration-300">{title}</h3>
                <p className="text-muted-foreground">{text}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-8">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center">
              <span className="text-gradient">Education</span>
            </h3>

            {/* Timeline */}
            <div className="relative space-y-5">
              <div className="absolute left-4 md:left-6 top-2 bottom-2 w-[2px] bg-gradient-to-b from-primary via-accent to-transparent opacity-40" />

              {eduItems.map((item, i) => (
                <div
                  key={item.title}
                  className="relative pl-12 md:pl-16 animate-fadeInUp"
                  style={{ animationDelay: `${i * 150}ms`, animationFillMode: "both" }}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-2 md:left-4 top-6 w-5 h-5 rounded-full bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/50 animate-pulse-slow ring-4 ring-background" />

                  <Card className="group relative overflow-hidden bg-card/60 backdrop-blur-sm border-border/50 hover:border-primary/40 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/20">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-primary via-accent to-primary transition-all duration-700" />
                    <CardContent className="relative p-6">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
                        <div>
                          <h4 className="text-xl font-bold group-hover:text-gradient transition-all duration-300">
                            {item.title}
                          </h4>
                          <p className="text-primary mt-1">{item.place}</p>
                          <p className="text-muted-foreground text-sm">{item.year}</p>
                        </div>
                        <div className={`self-start bg-gradient-to-r ${item.badgeColor} border px-4 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap group-hover:scale-105 transition-transform duration-300`}>
                          {item.badge}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
