import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import profileImage from "@/assets/varun-profile.jpg";

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 animate-bg-shift opacity-20" 
           style={{
             background: 'radial-gradient(circle at 20% 20%, hsl(var(--primary) / 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, hsl(var(--accent) / 0.2) 0%, transparent 50%), radial-gradient(circle at 40% 60%, hsl(var(--primary-glow) / 0.1) 0%, transparent 50%)',
             backgroundSize: '100% 100%'
           }}>
      </div>
      
      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large floating elements */}
        <div className="absolute top-20 left-10 w-20 h-20 border border-primary/20 rounded-full animate-particle-float" style={{animationDelay: '0s'}}></div>
        <div className="absolute top-40 right-20 w-16 h-16 border border-accent/30 rounded-full animate-particle-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-40 left-20 w-12 h-12 border border-primary-glow/25 rounded-full animate-particle-float" style={{animationDelay: '4s'}}></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 border border-achievement/20 rounded-full animate-particle-float" style={{animationDelay: '1s'}}></div>
        
        {/* Small floating dots */}
        <div className="absolute top-60 left-1/4 w-3 h-3 bg-primary/40 rounded-full animate-pulse-slow" style={{animationDelay: '0.5s'}}></div>
        <div className="absolute top-32 right-1/3 w-2 h-2 bg-accent/50 rounded-full animate-pulse-slow" style={{animationDelay: '1.5s'}}></div>
        <div className="absolute bottom-60 right-1/4 w-4 h-4 bg-primary-glow/30 rounded-full animate-pulse-slow" style={{animationDelay: '3s'}}></div>
        <div className="absolute bottom-32 left-1/3 w-2 h-2 bg-achievement/40 rounded-full animate-pulse-slow" style={{animationDelay: '2.5s'}}></div>
        
        {/* Geometric shapes */}
        <div className="absolute top-1/4 left-1/2 w-8 h-8 border-2 border-primary/20 rotate-45 animate-particle-float" style={{animationDelay: '1.8s'}}></div>
        <div className="absolute bottom-1/4 right-1/2 w-6 h-6 border-2 border-accent/25 rotate-45 animate-particle-float" style={{animationDelay: '3.2s'}}></div>
      </div>
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6 animate-fadeInUp">
            <div className="space-y-2">
              <h1 className="text-5xl md:text-7xl font-bold">
                Hi, I'm{" "}
                <span className="text-gradient">Varun D K</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground">
                Final Year Undergraduate | Aspiring Data Scientist & AI Enthusiast
              </p>
            </div>
            
            <p className="text-lg text-muted-foreground max-w-2xl">
              Passionate about AI, Data Science, Machine Learning, and Web Development. 
              Motivated to build AI-powered solutions for real-world challenges.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" asChild>
                <a href="/varun-dk-resume.pdf" download="Varun-DK-Resume.pdf">
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              </Button>
              <Button variant="outline" size="lg">
                <Mail className="w-4 h-4" />
                Contact Me
              </Button>
            </div>

            <div className="flex space-x-4">
               <a
                 href="https://www.linkedin.com/in/varun-dk"
                 target="_blank"
                 rel="noopener noreferrer external"
                 className="p-3 rounded-full bg-secondary hover:bg-card-hover transition-colors"
                 onClick={(e) => { e.preventDefault(); window.open('https://www.linkedin.com/in/varun-dk', '_blank', 'noopener,noreferrer'); }}
               >
                 <Linkedin className="w-5 h-5" />
               </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-secondary hover:bg-card-hover transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="mailto:varundkvarundk0@gmail.com"
                className="p-3 rounded-full bg-secondary hover:bg-card-hover transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center lg:justify-end animate-float">
            <div className="relative">
              <div className="w-80 h-80 rounded-full hero-gradient p-1">
                <img
                  src={profileImage}
                  alt="Varun D K"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};