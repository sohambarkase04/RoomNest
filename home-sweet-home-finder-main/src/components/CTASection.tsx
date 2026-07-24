import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth";

const CTASection = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handlePost = () => {
    navigate(user ? "/post" : "/auth");
  };

  return (
    <section className="py-20 bg-primary">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">
          Have a Room or Flat to Rent?
        </h2>
        <p className="text-primary-foreground/85 max-w-xl mx-auto mb-8 text-lg">
          Whether you're an owner or a student with a vacancy — post your listing for free and reach thousands of students looking for a place.
        </p>
        <Button
          size="lg"
          onClick={handlePost}
          className="bg-card text-foreground hover:bg-card/90 rounded-xl gap-2 text-base font-semibold px-8"
        >
          <PlusCircle className="h-5 w-5" />
          Post Your Listing — It's Free
        </Button>
      </div>
    </section>
  );
};

export default CTASection;
