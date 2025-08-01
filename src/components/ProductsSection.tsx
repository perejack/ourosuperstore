import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Star, Heart, ShoppingCart, Eye } from "lucide-react";
import { fetchSaleProducts, fetchFeaturedProducts, fetchNewProducts, transformProduct } from "@/lib/dataService";
import { useNavigate } from "react-router-dom";
const ProductCard = ({ product }: { product: any }) => {
  const navigate = useNavigate();
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <Card className="superstore-card group overflow-hidden">
      <CardContent className="p-0">
        <div className="relative overflow-hidden aspect-square">
          <img
            src={product.image || "https://picsum.photos/300/300?random=999"}
            alt={product.name}
            width={300}
            height={300}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "https://picsum.photos/300/300?random=999";
            }}
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.discount && (
              <Badge className="bg-superstore-red text-white">
                -{product.discount}%
              </Badge>
            )}
            {product.isNew && (
              <Badge className="bg-superstore-green text-white">
                New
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
            <Button size="icon" variant="secondary" className="w-10 h-10 rounded-full shadow-lg">
              <Eye className="w-4 h-4" />
            </Button>
          </div>
          
          {/* Add to Cart Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button className="w-full superstore-btn-primary" onClick={() => navigate(`/product/${product.id}`, { state: { product } })}>
              <ShoppingCart className="w-4 h-4 mr-2" />
              Buy Now
            </Button>
          </div>
        </div>
        
        <div className="p-6">
          <div className="mb-2">
            <Badge variant="outline" className="text-xs">
              {product.category}
            </Badge>
          </div>
          
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          
          <div className="flex items-center gap-1 mb-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground ml-1">
              ({product.reviews})
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-primary">
                KShs {product.price.toLocaleString()}
              </span>
              {product.originalPrice && product.originalPrice !== product.price && (
                <span className="text-sm text-muted-foreground line-through">
                  KShs {product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const ProductsSection = () => {
  const [products, setProducts] = useState({
    sale: [],
    featured: [],
    new: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const [saleData, featuredData, newData] = await Promise.all([
          fetchSaleProducts(),
          fetchFeaturedProducts(),
          fetchNewProducts()
        ]);

        setProducts({
          sale: saleData.map(transformProduct),
          featured: featuredData.map(transformProduct),
          new: newData.map(transformProduct)
        });
      } catch (error) {
        console.error('Error loading products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  if (loading) {
    return (
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading products...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gradient-primary mb-4">
            Our Products
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our carefully curated selection of quality products
          </p>
        </div>

        <Tabs defaultValue="sale" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12">
            <TabsTrigger value="sale" className="text-lg">On Sale</TabsTrigger>
            <TabsTrigger value="featured" className="text-lg">Featured</TabsTrigger>
            <TabsTrigger value="new" className="text-lg">New</TabsTrigger>
          </TabsList>
          
          <TabsContent value="sale">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.sale.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="featured">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="new">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.new.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <div className="text-center mt-12">
          <Button className="superstore-btn-outline text-lg px-8 py-4">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;