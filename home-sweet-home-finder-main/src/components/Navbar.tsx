import { Home, Menu, X, LogOut } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handlePost = () => {
    if (user) {
      navigate("/post");
    } else {
      navigate("/auth");
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <a href="/" className="flex items-center gap-2">
          <Home className="h-6 w-6 text-primary" />
          <span className="text-xl font-display font-bold text-foreground">RoomNest</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          <a href="#listings" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Browse Rooms</a>
          <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">How It Works</a>
          <a href="#categories" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Categories</a>
          {user ? (
            <div className="flex items-center gap-3">
              <Button size="sm" onClick={handlePost}>Post a Room</Button>
              <Button size="sm" variant="ghost" onClick={signOut}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Button size="sm" variant="outline" onClick={() => navigate("/auth")}>Sign In</Button>
              <Button size="sm" onClick={handlePost}>Post a Room</Button>
            </div>
          )}
        </div>

        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-card border-b border-border px-4 pb-4 flex flex-col gap-3 animate-fade-in">
          <a href="#listings" className="text-sm font-medium text-muted-foreground py-2">Browse Rooms</a>
          <a href="#how-it-works" className="text-sm font-medium text-muted-foreground py-2">How It Works</a>
          <a href="#categories" className="text-sm font-medium text-muted-foreground py-2">Categories</a>
          {user ? (
            <>
              <Button size="sm" className="w-full" onClick={handlePost}>Post a Room</Button>
              <Button size="sm" variant="ghost" className="w-full" onClick={signOut}>Sign Out</Button>
            </>
          ) : (
            <>
              <Button size="sm" variant="outline" className="w-full" onClick={() => navigate("/auth")}>Sign In</Button>
              <Button size="sm" className="w-full" onClick={handlePost}>Post a Room</Button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
