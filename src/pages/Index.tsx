import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CategoriesSection from "@/components/CategoriesSection";
import ProductsSection from "@/components/ProductsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background smooth-scroll prevent-layout-shift">
      <Header />
      <HeroSection />
      <CategoriesSection />
      <ProductsSection />
      <Footer />
    </div>
  );
};

export default Index;
