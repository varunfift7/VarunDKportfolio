import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, Linkedin, MapPin, Send, Copy, Sparkles, MessageSquare } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Please enter a valid email").max(200),
  subject: z.string().trim().min(1, "Subject is required").max(150),
  message: z.string().trim().min(1, "Message is required").max(1000, "Message must be less than 1000 characters"),
});

const MY_EMAIL = "varundkvarundk0@gmail.com";

type MailLinks = { gmail: string; outlook: string; yahoo: string; mailto: string };

export const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [links, setLinks] = useState<MailLinks | null>(null);
  const [sending, setSending] = useState(false);
  const { toast } = useToast();

  const buildLinks = (v: { name: string; email: string; subject: string; message: string }): MailLinks => {
    const subjectText = `[Portfolio] ${v.subject}`;
    const bodyText = `Hi Varun,\r\n\r\n${v.message}\r\n\r\n— ${v.name}\r\n${v.email}`;
    const su = encodeURIComponent(subjectText);
    const body = encodeURIComponent(bodyText);
    return {
      gmail: `https://mail.google.com/mail/u/0/?fs=1&tf=cm&to=${MY_EMAIL}&su=${su}&body=${body}`,
      outlook: `https://outlook.live.com/mail/0/deeplink/compose?to=${MY_EMAIL}&subject=${su}&body=${body}`,
      yahoo: `https://compose.mail.yahoo.com/?to=${MY_EMAIL}&subject=${su}&body=${body}`,
      mailto: `mailto:${MY_EMAIL}?subject=${su}&body=${body}`,
    };
  };

  const openInNewTab = (url: string) => {
    // Anchor click breaks out of iframe sandboxes that block window.open
    const a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const v = contactSchema.parse({ name, email, subject, message }) as { name: string; email: string; subject: string; message: string };
      setSending(true);

      const built = buildLinks(v);
      setLinks(built);

      // Default mail client is the most reliable cross-browser path
      openInNewTab(built.mailto);

      toast({
        title: "Message ready ✉️",
        description: "Your default mail app should open. Or pick a webmail provider below.",
      });
    } catch (err) {
      if (err instanceof z.ZodError) {
        toast({ title: "Validation Error", description: err.errors[0].message, variant: "destructive" });
      }
    } finally {
      setTimeout(() => setSending(false), 600);
    }
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: MY_EMAIL, href: `mailto:${MY_EMAIL}` },
    { icon: Phone, label: "Phone", value: "+91-9901320736", href: "tel:+919901320736" },
    { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/varun-dk", href: "https://www.linkedin.com/in/varun-dk" },
    { icon: MapPin, label: "Location", value: "Karnataka, India", href: "#" },
  ];

  return (
    <section id="contact" className="relative py-20 px-6 bg-section overflow-hidden">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-10 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] bg-accent/10 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-fadeInUp">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm mb-4">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            Let's connect
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Get In Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have an opportunity, idea or project in mind? Drop me an email — I read every message.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-6 animate-fadeInUp" style={{ animationDelay: "120ms", animationFillMode: "both" }}>
            <div>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <Card
                      key={index}
                      className="group relative overflow-hidden bg-card/60 backdrop-blur-sm border-border/50 hover:border-primary/40 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/20 animate-fadeInUp"
                      style={{ animationDelay: `${index * 100 + 200}ms`, animationFillMode: "both" }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-primary via-accent to-primary transition-all duration-700" />
                      <CardContent className="relative p-6">
                        <a
                          href={info.href}
                          className={`flex items-center gap-4 ${info.href !== "#" ? "hover:text-primary" : ""} transition-colors`}
                          target={info.href.startsWith("http") ? "_blank" : undefined}
                          rel={info.href.startsWith("http") ? "noopener noreferrer external" : undefined}
                          onClick={(e) => {
                            if (info.href.startsWith("http")) {
                              e.preventDefault();
                              window.open(info.href, "_blank", "noopener,noreferrer");
                            }
                          }}
                        >
                          <div className="relative p-3 bg-gradient-to-br from-primary/20 to-accent/10 rounded-full ring-1 ring-primary/20 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                            <Icon className="w-5 h-5 text-primary" />
                            <span className="absolute inset-0 rounded-full bg-primary/30 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                          </div>
                          <div>
                            <p className="font-semibold">{info.label}</p>
                            <p className="text-muted-foreground text-sm">{info.value}</p>
                          </div>
                        </a>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            <Card className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-card/60 to-accent/10 border-primary/20 backdrop-blur-sm">
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-primary/20 rounded-full blur-3xl animate-pulse-slow" />
              <CardContent className="relative p-6">
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="w-4 h-4 text-primary" />
                  <h4 className="font-bold">Let's Work Together!</h4>
                </div>
                <p className="text-muted-foreground text-sm">
                  I'm always open to discussing new opportunities, innovative projects, and ways to contribute to meaningful technology solutions.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Email Form */}
          <Card className="group relative overflow-hidden bg-card/70 backdrop-blur-md border-border/50 hover:border-primary/40 transition-all duration-500 animate-fadeInUp" style={{ animationDelay: "200ms", animationFillMode: "both" }}>
            <div className="absolute -inset-px bg-gradient-to-br from-primary/30 via-transparent to-accent/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-60" />
            <CardContent className="relative p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 ring-1 ring-primary/20">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Send me an Email</h3>
                  <p className="text-xs text-muted-foreground">Pre-fills Gmail with your message</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="group/field">
                    <label className="block text-sm font-medium mb-2">Your Name</label>
                    <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" required maxLength={100} className="bg-background/50 border-border/60 focus-visible:ring-primary/40 transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Your Email</label>
                    <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@company.com" required maxLength={200} className="bg-background/50 border-border/60 focus-visible:ring-primary/40 transition-all" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Subject</label>
                  <Input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Project collaboration / Job opportunity" required maxLength={150} className="bg-background/50 border-border/60 focus-visible:ring-primary/40 transition-all" />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <Textarea rows={5} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell me about your project or idea..." required maxLength={1000} className="bg-background/50 border-border/60 focus-visible:ring-primary/40 transition-all resize-none" />
                </div>

                <Button variant="hero" size="lg" className="w-full group/btn relative overflow-hidden" type="submit" disabled={sending}>
                  <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  <Send className={`w-4 h-4 transition-transform ${sending ? "animate-pulse" : "group-hover/btn:translate-x-1 group-hover/btn:-translate-y-0.5"}`} />
                  {sending ? "Preparing..." : "Send Email"}
                </Button>

                {links && (
                  <div className="pt-3 space-y-3 animate-fadeInUp">
                    <p className="text-xs text-center text-muted-foreground">
                      Default mail app didn't open? Pick your webmail:
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      <a
                        href={links.gmail}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-md border border-primary/30 bg-primary/10 px-3 py-2 text-xs font-medium text-primary hover:bg-primary/20 hover:-translate-y-0.5 transition-all"
                      >
                        Gmail
                      </a>
                      <a
                        href={links.outlook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-md border border-border bg-card/60 px-3 py-2 text-xs font-medium hover:bg-card hover:-translate-y-0.5 transition-all"
                      >
                        Outlook
                      </a>
                      <a
                        href={links.yahoo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-md border border-border bg-card/60 px-3 py-2 text-xs font-medium hover:bg-card hover:-translate-y-0.5 transition-all"
                      >
                        Yahoo
                      </a>
                    </div>
                    <Button
                      variant="outline"
                      className="w-full"
                      type="button"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(MY_EMAIL);
                          toast({ title: "Email copied", description: MY_EMAIL });
                        } catch {
                          toast({ title: "Copy failed", variant: "destructive" });
                        }
                      }}
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Copy email address
                    </Button>
                  </div>
                )}
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
