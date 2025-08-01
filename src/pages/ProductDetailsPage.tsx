import { useParams, useNavigate, useLocation } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Phone, ShoppingCart } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";

const WHATSAPP_NUMBER = "+254732846105";

// Carousel can be enhanced if multiple images exist, for now use single image
const ProductDetailsPage = () => {
  const { productId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    // Prefer product from location state (from navigation), fallback to localStorage or placeholder
    if (location.state && location.state.product) {
      setProduct(location.state.product);
      localStorage.setItem("lastProduct", JSON.stringify(location.state.product));
    } else {
      const last = localStorage.getItem("lastProduct");
      if (last) setProduct(JSON.parse(last));
    }
  }, [location.state]);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-32 text-center">
          <h1 className="text-3xl font-bold mb-6">Product Not Found</h1>
          <Button onClick={() => navigate("/")}>Back to Home</Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="py-16 bg-gradient-to-br from-superstore-navy/10 to-superstore-green/10 animate-fade-in">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          {/* Product Image/Carousel */}
          <div className="rounded-2xl overflow-hidden shadow-xl relative group">
            <img
              src={product.image || "https://picsum.photos/400/400?random=999"}
              alt={product.name}
              className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = "https://picsum.photos/400/400?random=999";
              }}
            />
            {product.discount && (
              <Badge className="absolute top-4 left-4 bg-superstore-red text-white animate-pulse">
                -{product.discount}% OFF
              </Badge>
            )}
            {product.isNew && (
              <Badge className="absolute top-16 left-4 bg-superstore-green text-white animate-bounce">
                New
              </Badge>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-extrabold mb-2 text-gradient-primary animate-text-gradient">
                {product.name}
              </h2>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl font-bold text-primary">KShs {product.price.toLocaleString()}</span>
                {product.originalPrice && product.originalPrice !== product.price && (
                  <span className="text-lg text-muted-foreground line-through">KShs {product.originalPrice.toLocaleString()}</span>
                )}
              </div>
              <div className="flex items-center gap-2 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < Math.floor(product.rating || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                  />
                ))}
                <span className="text-sm text-muted-foreground ml-2">({product.reviews || 0} reviews)</span>
              </div>
              <Badge variant="outline" className="text-xs mb-2">{product.category}</Badge>
            </div>

            <div>
              <p className="text-lg text-muted-foreground mb-6">
                {product.description || "Experience the best quality and value with this premium product. Order now for fast delivery!"}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=I'm%20interested%20in%20${encodeURIComponent(product.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button className="w-full flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white text-lg shadow-lg py-4 animate-pop">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                    </svg>
                    Order with WhatsApp
                  </Button>
                </a>
                <a href={`tel:${WHATSAPP_NUMBER}`} className="flex-1">
                  <Button className="w-full flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white text-lg shadow-lg py-4 animate-pop">
                    <Phone className="w-6 h-6" />
                    Call to Order
                  </Button>
                </a>
              </div>
              <div className="mt-6 text-sm text-muted-foreground">
                <span>Need help? Call us on <a href={`tel:${WHATSAPP_NUMBER}`} className="text-primary underline">{WHATSAPP_NUMBER}</a></span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ProductDetailsPage;
