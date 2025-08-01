import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Star, Zap, Gift } from "lucide-react";
import specialOfferImg from "@/assets/special-offer.png";
import qualityProductsBg from "@/assets/quality-products-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Main Hero */}
      <div className="bg-gradient-hero text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">
                  <Star className="w-4 h-4 mr-2" />
                  Welcome to our Awesome Store
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                  Your Ultimate
                  <span className="text-gradient-accent block">Shopping</span>
                  Destination
                </h1>
                <p className="text-xl text-white/90 leading-relaxed max-w-md">
                  Discover quality products across all categories with unbeatable prices and exceptional service.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="superstore-btn-accent text-lg px-8 py-4">
                  <Zap className="w-5 h-5 mr-2" />
                  Shop Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button variant="outline" className="superstore-btn-outline border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-4">
                  Learn More
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <Card className="superstore-card transform rotate-3 hover:rotate-0 transition-transform duration-300 overflow-hidden">
                  <CardContent className="p-0 relative h-48">
                    <img
                      src={specialOfferImg}
                      alt="Special Offer"
                      width={300}
                      height={192}
                      className="absolute inset-0 w-full h-full object-cover opacity-90"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="relative z-10 p-6 h-full flex flex-col justify-end text-white">
                      <h3 className="font-bold text-lg mb-2">Special Offers</h3>
                      <p className="text-sm text-white/90">Get amazing discounts on selected products</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="superstore-card transform -rotate-3 hover:rotate-0 transition-transform duration-300 mt-8 overflow-hidden">
                  <CardContent className="p-0 relative h-48">
                    <img
                      src={qualityProductsBg}
                      alt="Quality Products"
                      width={300}
                      height={192}
                      className="absolute inset-0 w-full h-full object-cover opacity-90"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="relative z-10 p-6 h-full flex flex-col justify-end text-white">
                      <h3 className="font-bold text-lg mb-2">Quality Products</h3>
                      <p className="text-sm text-white/90">Premium quality guaranteed on all items</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Promotional Banners */}
      <div className="container mx-auto px-4 -mt-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="superstore-card bg-gradient-to-r from-superstore-orange to-superstore-orange/90 text-white hover:scale-105 transition-transform duration-300">
            <CardContent className="p-6 text-center">
              <div className="space-y-3">
                <h3 className="font-bold text-xl">BIG BRANDS</h3>
                <p className="text-white/90">Enjoy significant discounts on high-quality products at affordable prices</p>
                <Button variant="secondary" className="bg-white text-superstore-orange hover:bg-white/90">
                  Shop Now
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="superstore-card bg-gradient-to-r from-superstore-green to-superstore-green/90 text-white hover:scale-105 transition-transform duration-300">
            <CardContent className="p-6 text-center">
              <div className="space-y-3">
                <h3 className="font-bold text-xl">NEW OFFERS</h3>
                <p className="text-white/90">Get unbeatable deals and redeem free gifts on selected products</p>
                <Button variant="secondary" className="bg-white text-superstore-green hover:bg-white/90">
                  Explore
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="superstore-card bg-gradient-to-r from-superstore-red to-superstore-red/90 text-white hover:scale-105 transition-transform duration-300">
            <CardContent className="p-6 text-center">
              <div className="space-y-3">
                <h3 className="font-bold text-xl">HUGE SALE</h3>
                <p className="text-white/90">Up to 20% OFF on all categories. Limited time offer!</p>
                <Button variant="secondary" className="bg-white text-superstore-red hover:bg-white/90">
                  Save Now
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;