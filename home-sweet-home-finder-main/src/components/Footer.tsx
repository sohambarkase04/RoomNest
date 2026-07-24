import { Home } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Home className="h-5 w-5 text-primary" />
              <span className="text-lg font-display font-bold text-background">RoomNest</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Helping students find their perfect room in any city. No brokers, no hassle.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-background mb-3 font-sans">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Browse Rooms</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Post a Listing</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">How It Works</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-background mb-3 font-sans">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Safety Tips</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-background mb-3 font-sans">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-muted-foreground/20 pt-6 text-center text-xs text-muted-foreground">
          © 2026 RoomNest. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
