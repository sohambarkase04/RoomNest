import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { Home, Upload, X, ArrowLeft } from "lucide-react";

const AMENITIES = ["Wi-Fi", "AC", "Laundry", "Parking", "Furnished", "Kitchen", "Power Backup", "Gym", "Security"];

const ROOM_TYPES = [
  { value: "pg", label: "PG / Hostel" },
  { value: "shared_room", label: "Shared Room" },
  { value: "entire_flat", label: "Entire Flat" },
  { value: "entire_property", label: "Entire Property" },
] as const;

const PostListing = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    location: "",
    city: "",
    room_type: "shared_room" as "pg" | "shared_room" | "entire_flat" | "entire_property",
    amenities: [] as string[],
    contact_phone: "",
    contact_email: "",
  });

  useEffect(() => {
    if (!authLoading && !user) navigate("/auth");
  }, [user, authLoading, navigate]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (images.length + files.length > 5) {
      toast({ title: "Max 5 images allowed", variant: "destructive" });
      return;
    }
    setImages((prev) => [...prev, ...files]);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => setPreviews((prev) => [...prev, reader.result as string]);
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const toggleAmenity = (amenity: string) => {
    setForm((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    if (!form.title.trim() || !form.price || !form.location.trim() || !form.city.trim()) {
      toast({ title: "Please fill all required fields", variant: "destructive" });
      return;
    }

    setLoading(true);

    try {
      // Insert listing
      const { data: listing, error: listingError } = await supabase
        .from("listings")
        .insert({
          user_id: user.id,
          title: form.title.trim(),
          description: form.description.trim(),
          price: parseFloat(form.price),
          location: form.location.trim(),
          city: form.city.trim(),
          room_type: form.room_type,
          amenities: form.amenities,
          contact_phone: form.contact_phone.trim() || null,
          contact_email: form.contact_email.trim() || user.email || null,
        })
        .select()
        .single();

      if (listingError) throw listingError;

      // Upload images
      for (const file of images) {
        const ext = file.name.split(".").pop();
        const path = `${user.id}/${listing.id}/${crypto.randomUUID()}.${ext}`;

        const { error: uploadError } = await supabase.storage
          .from("listing-images")
          .upload(path, file);

        if (uploadError) {
          console.error("Upload error:", uploadError);
          continue;
        }

        const { data: { publicUrl } } = supabase.storage
          .from("listing-images")
          .getPublicUrl(path);

        await supabase.from("listing_images").insert({
          listing_id: listing.id,
          image_url: publicUrl,
        });
      }

      toast({ title: "Listing posted successfully!" });
      navigate("/");
    } catch (error: any) {
      toast({ title: "Error posting listing", description: error.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <nav className="bg-card/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <a href="/" className="flex items-center gap-2">
            <Home className="h-6 w-6 text-primary" />
            <span className="text-xl font-display font-bold text-foreground">RoomNest</span>
          </a>
          <Button variant="ghost" onClick={() => navigate("/")} className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle className="font-display text-2xl">Post Your Room</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  placeholder="Spacious room near university campus"
                  required
                  maxLength={150}
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  placeholder="Describe your room, surroundings, rules, etc."
                  maxLength={2000}
                  rows={4}
                />
              </div>

              {/* Price & City */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Rent (₹/month) *</Label>
                  <Input
                    id="price"
                    type="number"
                    min="0"
                    value={form.price}
                    onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                    placeholder="5000"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    value={form.city}
                    onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                    placeholder="Mumbai"
                    required
                    maxLength={100}
                  />
                </div>
              </div>

              {/* Location */}
              <div className="space-y-2">
                <Label htmlFor="location">Full Address / Area *</Label>
                <Input
                  id="location"
                  value={form.location}
                  onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                  placeholder="Andheri West, near XYZ College"
                  required
                  maxLength={300}
                />
              </div>

              {/* Room Type */}
              <div className="space-y-3">
                <Label>Room Type *</Label>
                <RadioGroup
                  value={form.room_type}
                  onValueChange={(val) => setForm((f) => ({ ...f, room_type: val as typeof f.room_type }))}
                  className="grid grid-cols-2 gap-3"
                >
                  {ROOM_TYPES.map((type) => (
                    <div key={type.value} className="flex items-center space-x-2 border border-border rounded-lg p-3 hover:bg-secondary/50 transition-colors">
                      <RadioGroupItem value={type.value} id={type.value} />
                      <Label htmlFor={type.value} className="cursor-pointer font-normal flex-1">{type.label}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              {/* Amenities - FIXED SECTION */}
              <div className="space-y-3">
                <Label>Amenities</Label>
                <div className="flex flex-wrap gap-3">
                  {AMENITIES.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center space-x-2 border border-border rounded-lg px-3 py-2 hover:bg-secondary/50 transition-colors"
                    >
                      <Checkbox 
                        id={amenity}
                        checked={form.amenities.includes(amenity)} 
                        onCheckedChange={() => toggleAmenity(amenity)}
                      />
                      <Label htmlFor={amenity} className="text-sm cursor-pointer select-none">
                        {amenity}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Images */}
              <div className="space-y-3">
                <Label>Photos (max 5)</Label>
                <div className="flex flex-wrap gap-3">
                  {previews.map((src, i) => (
                    <div key={i} className="relative w-24 h-24 rounded-lg overflow-hidden border border-border">
                      <img src={src} alt="" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full p-0.5"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                  {images.length < 5 && (
                    <label className="w-24 h-24 border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-primary transition-colors text-muted-foreground">
                      <Upload className="h-5 w-5" />
                      <span className="text-xs mt-1">Upload</span>
                      <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                    </label>
                  )}
                </div>
              </div>

              {/* Contact */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="contact_phone">Phone</Label>
                  <Input
                    id="contact_phone"
                    value={form.contact_phone}
                    onChange={(e) => setForm((f) => ({ ...f, contact_phone: e.target.value }))}
                    placeholder="+91 98765 43210"
                    maxLength={20}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact_email">Contact Email</Label>
                  <Input
                    id="contact_email"
                    type="email"
                    value={form.contact_email}
                    onChange={(e) => setForm((f) => ({ ...f, contact_email: e.target.value }))}
                    placeholder={user?.email || "your@email.com"}
                    maxLength={255}
                  />
                </div>
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={loading}>
                {loading ? "Posting..." : "Post Listing — It's Free"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PostListing;