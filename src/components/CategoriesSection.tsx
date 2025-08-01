import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Sparkles, 
  Package, 
  Wheat, 
  Wrench, 
  Home, 
  PenTool, 
  Archive,
  ShoppingBag
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import beautyAestheticsImg from "@/assets/beauty-aesthetics.jpg";
import confectioneryImg from "@/assets/confectionery.jpg";
import farmInputsImg from "@/assets/farm-inputs.jpg";
import foodstuffsImg from "@/assets/foodstuffs.jpg";
import hardwareImg from "@/assets/hardware.jpg";
import householdImg from "@/assets/household.jpg";
import stationeryImg from "@/assets/stationery.jpg";
import storageImg from "@/assets/storage.jpg";

const categories = [
  {
    name: "Beauty & Aesthetics",
    icon: Sparkles,
    color: "from-pink-500 to-rose-500",
    count: "250+ Products",
    image: beautyAestheticsImg,
    slug: "beauty-aesthetics"
  },
  {
    name: "Confectionery",
    icon: Package,
    color: "from-purple-500 to-indigo-500",
    count: "180+ Products",
    image: confectioneryImg,
    slug: "confectionery"
  },
  {
    name: "Farm Inputs",
    icon: Wheat,
    color: "from-green-500 to-emerald-500",
    count: "320+ Products",
    image: farmInputsImg,
    slug: "farm-inputs"
  },
  {
    name: "Food Stuff",
    icon: ShoppingBag,
    color: "from-blue-500 to-cyan-500",
    count: "450+ Products",
    image: foodstuffsImg,
    slug: "foodstuffs"
  },
  {
    name: "Hardware",
    icon: Wrench,
    color: "from-gray-600 to-slate-600",
    count: "200+ Products",
    image: hardwareImg,
    slug: "hardware"
  },
  {
    name: "Household",
    icon: Home,
    color: "from-orange-500 to-amber-500",
    count: "380+ Products",
    image: householdImg,
    slug: "household"
  },
  {
    name: "Stationery",
    icon: PenTool,
    color: "from-red-500 to-pink-500",
    count: "150+ Products",
    image: stationeryImg,
    slug: "stationery"
  },
  {
    name: "Storage",
    icon: Archive,
    color: "from-teal-500 to-cyan-500",
    count: "100+ Products",
    image: storageImg,
    slug: "storage"
  }
];

const CategoriesSection = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (slug: string) => {
    navigate(`/category/${slug}`);
  };
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gradient-primary mb-4">
            Shop by Category
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our extensive range of products across all categories
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6 mb-12">
          {categories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Card 
                key={category.name}
                className="superstore-card category-card-hover group cursor-pointer overflow-hidden"
                onClick={() => handleCategoryClick(category.slug)}
              >
                <CardContent className="p-0 relative">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={category.image} 
                      alt={category.name}
                      width={300}
                      height={192}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className={`absolute top-3 right-3 w-12 h-12 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="font-semibold text-lg mb-1 group-hover:text-accent transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-white/80">{category.count}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Special Sale Banner */}
        <Card className="superstore-card bg-gradient-to-r from-black to-gray-900 text-white">
          <CardContent className="p-8 text-center">
            <div className="max-w-4xl mx-auto">
              <h3 className="text-3xl font-bold mb-4">HUGE SALE - UP TO 20% OFF</h3>
              <p className="text-xl text-white/90 mb-6">
                Don't miss out on incredible savings across all categories. Limited time offer!
              </p>
              <Button className="superstore-btn-accent text-lg px-8 py-4">
                Shop Sale Items
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default CategoriesSection;