import { Search, ClipboardList, MessageCircle, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Search",
    description: "Enter your city or locality and browse available rooms, PGs, and flats.",
  },
  {
    icon: ClipboardList,
    title: "Filter & Compare",
    description: "Use filters for budget, room type, and amenities to find the best match.",
  },
  {
    icon: MessageCircle,
    title: "Connect",
    description: "Directly contact the owner or flatmate — no middlemen, no broker fees.",
  },
  {
    icon: CheckCircle,
    title: "Move In",
    description: "Visit the place, finalize the deal, and settle into your new home!",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
            How It Works
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Finding a room has never been easier. Four simple steps to your new home.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={step.title} className="text-center">
              <div className="relative mx-auto mb-6">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <step.icon className="h-7 w-7 text-primary" />
                </div>
                <span className="absolute -top-1 -right-1 h-7 w-7 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">
                  {i + 1}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
