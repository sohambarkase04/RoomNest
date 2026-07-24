import { Search, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold text-primary-foreground mb-6 animate-fade-in-up">
          Find Your Perfect <br />Room in the City
        </h1>
        <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
          Affordable PGs, shared rooms & flats for students. Posted by owners and fellow students — no brokers, no hassle.
        </p>

        <div className="max-w-2xl mx-auto bg-card rounded-2xl p-2 shadow-lg flex flex-col sm:flex-row gap-2 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <div className="flex items-center gap-2 flex-1 bg-secondary rounded-xl px-4 py-3">
            <MapPin className="h-5 w-5 text-muted-foreground shrink-0" />
            <input
              type="text"
              placeholder="Enter city or locality..."
              className="bg-transparent text-foreground placeholder:text-muted-foreground outline-none w-full text-sm"
            />
          </div>
          <Button size="lg" className="rounded-xl gap-2 px-8">
            <Search className="h-4 w-4" />
            Search
          </Button>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-6 animate-fade-in-up" style={{ animationDelay: "0.45s" }}>
          {["Mumbai", "Delhi", "Bangalore", "Pune", "Hyderabad"].map((city) => (
            <span
              key={city}
              className="bg-primary-foreground/20 text-primary-foreground text-xs font-medium px-4 py-1.5 rounded-full backdrop-blur-sm cursor-pointer hover:bg-primary-foreground/30 transition-colors"
            >
              {city}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
