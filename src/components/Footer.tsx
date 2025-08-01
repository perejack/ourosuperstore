import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Send
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-superstore-navy to-slate-900 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 py-12">
          <Card className="superstore-card bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4 text-white">Stay Updated with Our Latest Offers</h3>
              <p className="text-white/80 mb-6 max-w-2xl mx-auto">
                Subscribe to our newsletter and be the first to know about exclusive deals, new products, and special promotions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input 
                  placeholder="Enter your email address"
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/60"
                />
                <Button className="superstore-btn-accent">
                  <Send className="w-4 h-4 mr-2" />
                  Subscribe
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">
                O
              </div>
              <div>
                <h2 className="text-2xl font-bold">Ouru</h2>
                <p className="text-sm text-white/70">Superstores Ltd</p>
              </div>
            </div>
            <p className="text-white/80 leading-relaxed">
              We aim to consistently deliver quality products to our customers and at the same time enabling them to sustain a competitive edge in their localities.
            </p>
            <div className="flex gap-4">
              <Button size="icon" variant="ghost" className="hover:bg-white/20 text-white">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="ghost" className="hover:bg-white/20 text-white">
                <Twitter className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="ghost" className="hover:bg-white/20 text-white">
                <Instagram className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* About Us */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold">About Us</h3>
            <div className="space-y-3">
              <Link to="/about" className="block text-white/80 hover:text-white transition-colors">About Us</Link>
              <Link to="/story" className="block text-white/80 hover:text-white transition-colors">Our Story</Link>
              <Link to="/careers" className="block text-white/80 hover:text-white transition-colors">Careers</Link>
              <Link to="/press" className="block text-white/80 hover:text-white transition-colors">Press</Link>
              <Link to="/faq" className="block text-white/80 hover:text-white transition-colors">FAQ</Link>
            </div>
          </div>

          {/* Site Map */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold">Site Map</h3>
            <div className="space-y-3">
              <Link to="/" className="block text-white/80 hover:text-white transition-colors">Home</Link>
              <Link to="/category/all" className="block text-white/80 hover:text-white transition-colors">Shop</Link>
              <Link to="/categories" className="block text-white/80 hover:text-white transition-colors">Categories</Link>
              <Link to="/offers" className="block text-white/80 hover:text-white transition-colors">Special Offers</Link>
              <Link to="/contact" className="block text-white/80 hover:text-white transition-colors">Contact</Link>
              <Link to="/admin/login" className="block text-white/80 hover:text-white transition-colors">Admin</Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 mt-1 text-accent" />
                <div>
                  <a href="tel:+254732846105" className="font-semibold text-lg hover:text-accent transition-colors">Customer Care: +254732846105</a>
                  <p className="text-white/80 text-sm">Available 24/7 for support</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 mt-1 text-accent" />
                <div>
                  <p className="font-medium">Business Hours:</p>
                  <p className="text-white/80 text-sm">Monday to Friday: 8am — 6:00pm</p>
                  <p className="text-white/80 text-sm">Saturday: 8am — 2:00pm</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 mt-1 text-accent" />
                <div>
                  <p className="font-medium">Email Us:</p>
                  <a href="mailto:info@ourustores.com" className="text-white/80 text-sm hover:text-white transition-colors">info@ourustores.com</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              &copy; 2025 Ouru Superstores Limited. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link to="/privacy" className="block text-white/80 hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="block text-white/80 hover:text-white transition-colors">Terms of Service</Link>
              <Link to="/return-policy" className="block text-white/80 hover:text-white transition-colors">Return Policy</Link>
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Chat Button & Admin Icon */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        <Button className="w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 shadow-lg hover:shadow-xl transition-all duration-300 mb-2" asChild>
          <a href="https://wa.me/254732846105" target="_blank" rel="noopener noreferrer">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
            </svg>
          </a>
        </Button>
        <Button className="w-12 h-12 rounded-full bg-gray-700 hover:bg-gray-900 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center" aria-label="Admin Panel" asChild>
          <a href="/admin/login">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </a>
        </Button>
      </div>

      {/* Admin Modal Placeholder */}
      {/* TODO: Implement Admin Modal */}
    </footer>
  );
};

export default Footer;