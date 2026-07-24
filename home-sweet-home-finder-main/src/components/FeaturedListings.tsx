import { MapPin, IndianRupee, Wifi, Wind, Utensils } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const FALLBACK_LISTINGS = [
  {
    id: "f1",
    title: "Sunny 2-Sharing PG near IIT",
    location: "Powai, Mumbai",
    price: 8500,
    room_type: "pg" as const,
    amenities: ["Wi-Fi", "AC"],
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop",
  },
  {
    id: "f2",
    title: "Spacious Flat — 1 Vacancy",
    location: "Koramangala, Bangalore",
    price: 12000,
    room_type: "shared_room" as const,
    amenities: ["Wi-Fi", "AC"],
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
  },
  {
    id: "f3",
    title: "Entire 2BHK Near Campus",
    location: "Hinjewadi, Pune",
    price: 18000,
    room_type: "entire_flat" as const,
    amenities: ["Wi-Fi"],
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
  },
  {
    id: "f4",
    title: "Girls PG with Home Food",
    location: "Ameerpet, Hyderabad",
    price: 7000,
    room_type: "pg" as const,
    amenities: ["Wi-Fi"],
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
  },
  {
    id: "f5",
    title: "Studio Apartment for Rent",
    location: "Hauz Khas, Delhi",
    price: 15500,
    room_type: "entire_flat" as const,
    amenities: ["AC", "Wi-Fi"],
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400&h=300&fit=crop",
  },
  {
    id: "f6",
    title: "Triple Sharing — Boys Only",
    location: "Viman Nagar, Pune",
    price: 5500,
    room_type: "shared_room" as const,
    amenities: ["Wi-Fi"],
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&h=300&fit=crop",
  },
];

const ROOM_TYPE_LABELS: Record<string, string> = {
  pg: "PG",
  shared_room: "Shared Room",
  entire_flat: "Entire Flat",
  entire_property: "Entire Property",
};

const amenityIcons: Record<string, React.ReactNode> = {
  "Wi-Fi": <Wifi className="h-3.5 w-3.5" />,
  "AC": <Wind className="h-3.5 w-3.5" />,
  "Meals": <Utensils className="h-3.5 w-3.5" />,
};

const FeaturedListings = () => {
  const [listings, setListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchListings = async () => {
      const { data, error } = await supabase
        .from("listings")
        .select("*, listing_images(image_url)")
        .eq("is_active", true)
        .order("created_at", { ascending: false })
        .limit(6);

      if (!error && data && data.length > 0) {
        setListings(data);
      } else {
        setListings(FALLBACK_LISTINGS.map((l) => ({ ...l, listing_images: [{ image_url: l.image }] })));
      }
      setLoading(false);
    };
    fetchListings();
  }, []);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN").format(price);

  return (
    <section id="listings" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
            Featured Listings
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Hand-picked rooms and flats, verified and ready for you to move in.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((listing) => {
            const image = listing.listing_images?.[0]?.image_url ||
              "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop";
            return (
              <div
                key={listing.id}
                className="bg-card rounded-2xl overflow-hidden border border-border group hover:border-primary/30 transition-all duration-300"
                style={{ boxShadow: "var(--card-shadow)" }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={image}
                    alt={listing.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs">
                    {ROOM_TYPE_LABELS[listing.room_type] || listing.room_type}
                  </Badge>
                </div>

                <div className="p-5">
                  <h3 className="font-semibold text-foreground text-base mb-2 group-hover:text-primary transition-colors">
                    {listing.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-3">
                    <MapPin className="h-3.5 w-3.5" />
                    {listing.location}
                  </div>

                  {listing.amenities?.length > 0 && (
                    <div className="flex items-center gap-3 mb-4 flex-wrap">
                      {listing.amenities.slice(0, 3).map((a: string) => (
                        <span key={a} className="flex items-center gap-1 text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-md">
                          {amenityIcons[a] || null} {a}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-foreground font-bold text-lg">
                      <IndianRupee className="h-4 w-4" />
                      {formatPrice(listing.price)}
                      <span className="text-xs font-normal text-muted-foreground ml-1">/month</span>
                    </div>
                    <Button size="sm" variant="outline" className="text-xs">
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Button size="lg" variant="outline" className="rounded-xl">
            Browse All Listings
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedListings;
