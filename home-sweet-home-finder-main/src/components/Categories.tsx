import { Building2, Users, Home, DoorOpen } from "lucide-react";

const categories = [
  {
    icon: DoorOpen,
    title: "PG / Hostel",
    description: "Furnished paying guest rooms with meals & amenities included.",
    count: "2,400+",
  },
  {
    icon: Users,
    title: "Shared Room",
    description: "Split rent with a roommate. Vacancies posted by current tenants.",
    count: "1,800+",
  },
  {
    icon: Home,
    title: "Entire Flat",
    description: "Full apartments available for rent. Posted directly by owners.",
    count: "950+",
  },
  {
    icon: Building2,
    title: "Entire Property",
    description: "Independent houses & villas available for groups or families.",
    count: "320+",
  },
];

const Categories = () => {
  return (
    <section id="categories" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
            What Are You Looking For?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Whether it's a PG, a shared room, or an entire flat — we've got you covered.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <div
              key={cat.title}
              className="group bg-card rounded-2xl p-6 border border-border hover:border-primary/40 transition-all duration-300 cursor-pointer"
              style={{ boxShadow: "var(--card-shadow)", animationDelay: `${i * 0.1}s` }}
            >
              <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <cat.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{cat.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{cat.description}</p>
              <span className="text-xs font-semibold text-primary">{cat.count} listings</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
