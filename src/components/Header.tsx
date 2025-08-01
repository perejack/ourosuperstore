import { Search, Phone, ShoppingCart, Menu, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-white shadow-soft sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-gradient-hero text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <Link to="/offers" className="nav-link text-white/90 hover:text-white">Special Offers</Link>
            <a href="tel:+254732846105" className="nav-link text-white/90 hover:text-white">Customer Care</a>
          </div>
          <a href="tel:+254732846105" className="flex items-center gap-2 hover:text-white/80 transition-colors">
            <Phone className="w-4 h-4" />
            <span className="font-medium">Call us now: +254732846105</span>
          </a>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">
              O
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gradient-primary">Ouru</h1>
              <p className="text-xs text-muted-foreground">Superstores Ltd</p>
            </div>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative flex">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input
                  placeholder="Search for Products..."
                  className="pl-12 pr-4 py-3 rounded-l-lg border-r-0 focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-48 rounded-none border-l-0 border-r-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="food">Food Stuff</SelectItem>
                  <SelectItem value="hardware">Hardware</SelectItem>
                  <SelectItem value="household">Household</SelectItem>
                  <SelectItem value="beauty">Beauty & Aesthetics</SelectItem>
                </SelectContent>
              </Select>
              <Button className="superstore-btn-primary rounded-l-none px-8">
                Search
              </Button>
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative hover:bg-primary/10">
              <Heart className="w-6 h-6" />
              <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 flex items-center justify-center bg-superstore-red text-white text-xs">
                0
              </Badge>
            </Button>
            <Button variant="ghost" size="icon" className="relative hover:bg-primary/10">
              <ShoppingCart className="w-6 h-6" />
              <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 flex items-center justify-center bg-superstore-red text-white text-xs">
                0
              </Badge>
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="border-t border-border/50">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-8 py-3">
            <Button variant="ghost" className="flex items-center gap-2 hover:bg-primary/10">
              <Menu className="w-5 h-5" />
              <span className="font-medium">All Categories</span>
            </Button>
            <div className="flex items-center gap-6 text-sm">
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/category/all" className="nav-link">Shop</Link>
              <Link to="/about" className="nav-link">About Us</Link>
              <Link to="/contact" className="nav-link">Contact</Link>
              <Link to="/blog" className="nav-link">Blog</Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;