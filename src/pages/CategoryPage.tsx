import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Star, Heart, ShoppingCart, Eye } from "lucide-react";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";
import { Product, Category } from "@/lib/supabase";

// Category display names and descriptions
const categoryInfo = {
  "beauty-aesthetics": {
    name: "Beauty & Aesthetics",
    description: "Discover premium beauty and aesthetic products"
  },
  "confectionery": {
    name: "Confectionery",
    description: "Sweet treats and confectionery delights"
  },
  "farm-inputs": {
    name: "Farm Inputs",
    description: "Quality agricultural supplies and farm inputs"
  },
  "foodstuffs": {
    name: "Foodstuffs",
    description: "Fresh and quality food products"
  },
  "hardware": {
    name: "Hardware",
    description: "Construction and hardware supplies"
  },
  "household": {
    name: "Household",
    description: "Essential household items and supplies"
  },
  "stationery": {
    name: "Stationery",
    description: "Office and school stationery supplies"
  },
  "storage": {
    name: "Storage",
    description: "Storage solutions for your needs"
  }
};

const ProductCard = ({ product }: { product: Product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const navigate = useNavigate();

  return (
    <Card className="superstore-card group overflow-hidden">
      <CardContent className="p-0">
        <div className="relative overflow-hidden aspect-square">
          <img 
            src={product.image_url || "https://picsum.photos/300/300?random=999"} 
            alt={product.name}
            width={300}
            height={300}
            loading="lazy"
            className="w-full h-full object-cover product-image-hover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "https://picsum.photos/300/300?random=999";
            }}
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.discount && product.discount > 0 && (
              <Badge className="bg-superstore-red text-white">
                -{product.discount}%
              </Badge>
            )}
            {product.is_featured && (
              <Badge className="bg-blue-600 text-white">
                Featured
              </Badge>
            )}
            {product.is_new && (
              <Badge className="bg-green-600 text-white">
                New
              </Badge>
            )}
            {product.is_on_sale && (
              <Badge className="bg-red-600 text-white">
                Sale
              </Badge>
            )}
          </div>
          
          {/* Quick Actions */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button 
              size="icon" 
              variant="secondary"
              className="w-10 h-10 rounded-full shadow-lg"
              onClick={() => setIsWishlisted(!isWishlisted)}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>
            <Button 
              size="icon" 
              variant="secondary" 
              className="w-10 h-10 rounded-full shadow-lg"
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <Eye className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        <div className="p-6">
          <h3 className="font-semibold text-lg mb-2 group-hover:text-superstore-green transition-colors">
            {product.name}
          </h3>
          
          <div className="flex items-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
            <span className="text-sm text-muted-foreground ml-2">({product.reviews})</span>
          </div>
          
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-superstore-green">
                KShs {product.price.toLocaleString()}
              </span>
              {product.original_price && product.original_price !== product.price && (
                <span className="text-sm text-muted-foreground line-through">
                  KShs {product.original_price.toLocaleString()}
                </span>
              )}
            </div>
          </div>
          
          <Button 
            className="w-full bg-superstore-green hover:bg-superstore-green/90 text-white"
            onClick={() => navigate(`/product/${product.id}`)}
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Buy Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

const CategoryPage = () => {
  const { categorySlug } = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const category = categoryInfo[categorySlug as keyof typeof categoryInfo];

  useEffect(() => {
    const fetchProducts = async () => {
      if (!categorySlug) return;
      
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('category', categorySlug);

        if (error) {
          console.error('Error fetching products:', error);
        } else {
          setProducts(data || []);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categorySlug]);

  if (!category) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Category Not Found</h1>
          <p className="text-muted-foreground mb-8">The category you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Category Header */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <Button 
              variant="outline" 
              className="mb-6"
              onClick={() => navigate('/')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
            <h1 className="text-4xl font-bold text-gradient-primary mb-4">
              {category.name}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {category.description}
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-0">
                  <div className="bg-gray-200 h-64 w-full"></div>
                  <div className="p-4 space-y-2">
                    <div className="bg-gray-200 h-4 w-3/4 rounded"></div>
                    <div className="bg-gray-200 h-4 w-1/2 rounded"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg mb-4">No products found in this category.</p>
            <p className="text-sm text-muted-foreground mb-8">
              Products will appear here once they are added to the database.
            </p>
            <Button onClick={() => navigate('/')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </div>
        )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CategoryPage;