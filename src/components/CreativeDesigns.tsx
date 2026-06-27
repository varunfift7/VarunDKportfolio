import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Palette,
  Sparkles,
  Share2,
  Image as ImageIcon,
  Target,
  Pin,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import eventPoster from "@/assets/designs/event-poster.png";
import rcbVirat from "@/assets/designs/rcb-virat.jpeg";
import passportStories from "@/assets/designs/passport-stories.jpeg";
import viratLegacy from "@/assets/designs/virat-kohli-legacy.jpeg";
import michaelJackson from "@/assets/designs/michael-jackson.jpeg";
import ishowspeed from "@/assets/designs/ishowspeed.jpeg";
import farewellParty from "@/assets/designs/farewell-party.png";

const introItems = [
  { icon: Palette, label: "Visual Design" },
  { icon: Sparkles, label: "Creative Branding" },
  { icon: Share2, label: "Social Media Creatives" },
  { icon: ImageIcon, label: "Poster Designing" },
  { icon: Target, label: "Canva Expert" },
  { icon: Pin, label: "Pinterest Creator" },
];

const skillBadges = [
  "Canva",
  "Pinterest",
  "Poster Design",
  "Branding",
  "Typography",
  "UI Aesthetics",
  "Social Media",
  "Creative Thinking",
  "Color Theory",
];

const designs = [
  { title: "Sukalpa State Level Tech Fest", category: "Event Poster", image: eventPoster },
  { title: "Virat Kohli — Ee Sala Cup Namde", category: "Sports Branding", image: rcbVirat },
  { title: "Passport Stories", category: "Travel Creative", image: passportStories },
  { title: "One Team. One King. One Legacy", category: "Sports Poster", image: viratLegacy },
  { title: "Michael Jackson — The Interview", category: "Music Tribute", image: michaelJackson },
  { title: "IShowSpeed — Streamer of the Year", category: "Editorial", image: ishowspeed },
  { title: "Seniors Farewell — Legacy Forever", category: "Farewell", image: farewellParty },
];

const stats = [
  { icon: "🎨", value: 100, suffix: "+", label: "Designs Created" },
  { icon: "📌", value: 50, suffix: "+", label: "Pinterest Pins" },
  { icon: "🖌️", value: 25, suffix: "+", label: "Branding Projects" },
  { icon: "✨", value: 40, suffix: "+", label: "Visual Concepts" },
];

const CountUp = ({ end, suffix = "" }: { end: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            setCount(Math.floor(p * end));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

export const CreativeDesigns = () => {
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onScroll = () => {
      const idx = Math.round(el.scrollLeft / 340) % designs.length;
      setActiveDot(idx);
    };
    el.addEventListener("scroll", onScroll);
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const looped = [...designs, ...designs];

  return (
    <section id="creative" className="relative py-20 px-6 overflow-hidden">
      {/* Floating background shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-primary/10 blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-accent/10 blur-3xl animate-pulse-slow" />
        <div className="absolute top-1/2 left-1/3 w-40 h-40 rounded-full bg-primary/5 blur-2xl animate-float" />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <div className="text-center mb-14 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Creative Designs & <span className="text-gradient">Visual Branding</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Beyond coding, I enjoy crafting visually appealing posters, branding concepts, and
            social media creatives using Canva and modern design principles.
          </p>
        </div>

        {/* Two-column intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Left: intro card */}
          <Card className="bg-card/40 backdrop-blur-xl border border-primary/20 hover:border-primary/40 transition-all duration-500 hover:shadow-[0_0_40px_hsl(var(--primary)/0.25)]">
            <CardContent className="p-8">
              <div className="grid grid-cols-2 gap-4 mb-6">
                {introItems.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-3 rounded-lg bg-secondary/40 hover:bg-secondary transition-all duration-300 hover:translate-x-1"
                      style={{ animationDelay: `${i * 80}ms` }}
                    >
                      <Icon className="w-5 h-5 text-primary" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                  );
                })}
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Skilled in designing aesthetic posters and digital content using Canva with a strong
                eye for modern layouts, typography, color harmony, and branding. Passionate about
                creating engaging visuals that communicate ideas effectively.
              </p>
              <div className="flex flex-wrap gap-2">
                {skillBadges.map((b, i) => (
                  <span
                    key={b}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 text-foreground hover:from-primary/40 hover:to-accent/40 hover:scale-105 transition-all duration-300"
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    {b}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Right: interactive showcase preview */}
          <Card className="bg-card/40 backdrop-blur-xl border border-accent/20 hover:border-accent/40 transition-all duration-500 hover:shadow-[0_0_40px_hsl(var(--accent)/0.25)] overflow-hidden group">
            <CardContent className="p-0 relative h-full min-h-[320px]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
              <div className="relative h-full flex flex-col items-center justify-center p-8 text-center">
                <div className="grid grid-cols-3 gap-3 mb-6 w-full max-w-xs">
                  {designs.slice(0, 6).map((d, i) => (
                    <div
                      key={i}
                      className="aspect-square rounded-lg overflow-hidden border border-primary/20 hover:scale-110 transition-transform duration-500"
                      style={{ animationDelay: `${i * 100}ms` }}
                    >
                      <img
                        src={d.image}
                        alt={d.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                <h3 className="text-2xl font-bold mb-2 text-gradient">Design Showcase</h3>
                <p className="text-sm text-muted-foreground">
                  Scroll through the gallery below to explore my creative work.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Carousel */}
        <div className="relative mb-16">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold">Design Gallery</h3>
            <div className="flex gap-2">
              <Button size="icon" variant="outline" onClick={() => scrollBy(-1)} aria-label="Previous">
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="outline" onClick={() => scrollBy(1)} aria-label="Next">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div
            className="relative overflow-hidden"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div
              ref={trackRef}
              className="flex gap-6 overflow-x-auto scroll-smooth pb-4 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden"
              style={{ scrollbarWidth: "none" }}
            >
              <div
                className="flex gap-6"
                style={{
                  animation: paused ? "none" : "scroll-x 40s linear infinite",
                }}
              >
                {looped.map((d, i) => (
                  <div
                    key={i}
                    onClick={() => setLightbox(d.image)}
                    className="snap-start shrink-0 w-72 cursor-pointer group/card"
                  >
                    <div className="relative rounded-2xl overflow-hidden bg-card/40 backdrop-blur-xl border border-primary/20 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_hsl(var(--primary)/0.3)]">
                      <div className="aspect-[4/5] overflow-hidden">
                        <img
                          src={d.image}
                          alt={d.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                        />
                      </div>
                      <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-background/80 backdrop-blur flex items-center justify-center text-xs font-bold text-primary border border-primary/30">
                        C
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background/80 to-transparent">
                        <span className="inline-block px-2 py-0.5 mb-2 text-[10px] font-bold rounded-full bg-primary/20 text-primary border border-primary/30">
                          {d.category}
                        </span>
                        <h4 className="font-semibold text-sm">{d.title}</h4>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pagination dots */}
          <div className="flex justify-center gap-2 mt-4">
            {designs.map((_, i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeDot === i ? "w-8 bg-primary" : "w-2 bg-muted"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Find My Work */}
        <div className="mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-8">Find My Work</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {[
              {
                name: "Pinterest",
                url: "https://pin.it/1nEhKyfYE",
                icon: "📌",
                gradient: "from-red-500/20 to-pink-500/20",
                border: "border-red-500/30 hover:border-red-500/60",
                glow: "hover:shadow-[0_0_40px_rgba(239,68,68,0.4)]",
              },
              {
                name: "Canva",
                url: "https://canva.com/yourprofile",
                icon: "🎨",
                gradient: "from-cyan-500/20 to-purple-500/20",
                border: "border-cyan-500/30 hover:border-cyan-500/60",
                glow: "hover:shadow-[0_0_40px_hsl(var(--primary)/0.5)]",
              },
            ].map((s) => (
              <button
                key={s.name}
                type="button"
                onClick={() => window.open(s.url, "_blank", "noopener,noreferrer")}
                className={`group/btn block w-full text-left p-6 rounded-2xl bg-gradient-to-br ${s.gradient} backdrop-blur-xl border ${s.border} ${s.glow} transition-all duration-500 hover:-translate-y-1`}
              >
                <div className="flex items-center gap-4">
                  <div className="text-4xl group-hover/btn:scale-125 transition-transform duration-500">
                    {s.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xl font-bold">{s.name}</h4>
                      <ExternalLink className="w-4 h-4 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Explore my creative collections and visual designs.
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Why Design Matters */}
        <div className="mb-16">
          <div className="relative max-w-4xl mx-auto rounded-2xl p-[2px] bg-[length:200%_200%] animate-bg-shift"
            style={{
              backgroundImage:
                "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)), hsl(var(--primary-glow)), hsl(var(--accent)))",
            }}
          >
            <div className="rounded-2xl bg-card/80 backdrop-blur-xl p-8 md:p-12 text-center">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-gradient">
                Why Design Matters to Me
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I believe great design is not just about aesthetics—it is about communication.
                Whether developing software or creating posters, I focus on clarity, creativity, and
                user experience to make every project impactful.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Lightbox */}
      <Dialog open={!!lightbox} onOpenChange={(o) => !o && setLightbox(null)}>
        <DialogContent className="max-w-4xl bg-background/95 border-primary/30 p-2">
          {lightbox && (
            <img src={lightbox} alt="Design preview" className="w-full h-auto rounded-lg" />
          )}
        </DialogContent>
      </Dialog>

      <style>{`
        @keyframes scroll-x {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
};
