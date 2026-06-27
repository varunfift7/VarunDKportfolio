import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Trophy, Target, Users, BookOpen } from "lucide-react";
import culturalCertificate from "@/assets/cultural-coordinator-certificate.jpg";

export const Achievements = () => {
  const achievements = [
    {
      icon: Trophy,
      title: "1st Prize – Hackathon Winner",
      description: "Secured first place in competitive hackathon event",
      color: "text-achievement"
    },
    {
      icon: Target,
      title: "Coding Competitions & Quizzes",
      description: "Active participant in various programming challenges",
      color: "text-primary"
    },
    {
      icon: Users,
      title: "Cultural Coordinator",
      description: "Event leadership and coordination for branch activities",
      color: "text-accent",
      certificate: culturalCertificate,
      certificateType: "image"
    },
    {
      icon: BookOpen,
      title: "Technical Webinars",
      description: "Attended multiple technical sessions and workshops",
      color: "text-achievement"
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Achievements</h2>
          <p className="text-xl text-muted-foreground">
            Recognition and accomplishments throughout my journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {achievements.map((achievement, index) => {
            const IconComponent = achievement.icon;
            const hasCertificate = achievement.certificate;
            
            const handleCertificateClick = () => {
              if (achievement.certificateType === "pdf") {
                const link = document.createElement('a');
                link.href = achievement.certificate;
                link.download = `${achievement.title.replace(/[^a-z0-9]/gi, '_')}.pdf`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }
            };
            
            const cardContent = (
              <Card 
                key={index} 
                className={`bg-card hover:bg-card-hover transition-all duration-300 ${hasCertificate ? 'cursor-pointer' : ''}`}
                onClick={achievement.certificateType === "pdf" ? handleCertificateClick : undefined}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <IconComponent className={`w-8 h-8 ${achievement.color}`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{achievement.title}</h3>
                      <p className="text-muted-foreground">{achievement.description}</p>
                      {hasCertificate && (
                        <p className="text-sm text-primary mt-2">
                          {achievement.certificateType === "pdf" ? "Click to download certificate" : "Click to view certificate"}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );

            if (hasCertificate && achievement.certificateType === "image") {
              return (
                <Dialog key={index}>
                  <DialogTrigger asChild>
                    {cardContent}
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
                    <img 
                      src={achievement.certificate} 
                      alt={`${achievement.title} Certificate`}
                      className="w-full h-auto"
                    />
                  </DialogContent>
                </Dialog>
              );
            }

            return cardContent;
          })}
        </div>
      </div>
    </section>
  );
};