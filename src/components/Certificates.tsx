import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Award, ChevronDown } from "lucide-react";
import { useState } from "react";
import tcsIonCertificate from "@/assets/tcs-ion-certificate.png";

export const Certificates = () => {
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);

  return (
    <section id="certificates" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Certificates</h2>
          <p className="text-xl text-muted-foreground">
            Professional certifications and credentials
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="bg-card hover:bg-card-hover transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">TCS iON Career Edge - Young Professional</h3>
                  <p className="text-sm text-primary mb-2">TCS iON</p>
                  <p className="text-muted-foreground mb-4">
                    Comprehensive professional skills certification covering Communication, Soft Skills, 
                    Career Guidance, Interview Skills, Business Etiquette, and IT Foundational Skills
                  </p>
                  <p className="text-sm text-muted-foreground mb-4">
                    <strong>Duration:</strong> 15 Sep 2025 - 29 Sep 2025
                  </p>
                  
                  <Collapsible open={isCertificateOpen} onOpenChange={setIsCertificateOpen}>
                    <CollapsibleTrigger asChild>
                      <Button variant="outline" className="w-full sm:w-auto">
                        <Award className="w-4 h-4 mr-2" />
                        {isCertificateOpen ? "Hide Certificate" : "View Certificate"}
                        <ChevronDown className={`w-4 h-4 ml-2 transition-transform duration-300 ${isCertificateOpen ? "rotate-180" : ""}`} />
                      </Button>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="mt-4 animate-accordion-down">
                      <div className="rounded-lg overflow-hidden border border-border shadow-lg animate-fade-in">
                        <img 
                          src={tcsIonCertificate} 
                          alt="TCS iON Career Edge - Young Professional Certificate - Varun DK"
                          className="w-full h-auto"
                        />
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
