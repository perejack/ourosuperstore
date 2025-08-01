import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-center mb-8">About Ouru Superstores</h1>
            
            <Card className="mb-8">
              <CardContent className="p-8">
                <h2 className="text-2xl font-semibold mb-4">Our Story</h2>
                <p className="text-muted-foreground mb-4">
                  Ouru Superstores Limited has been serving customers with quality products and exceptional service for years. 
                  We are committed to providing a wide range of products across multiple categories to meet all your needs.
                </p>
                <p className="text-muted-foreground">
                  From beauty and aesthetics to hardware and household items, we ensure that every product meets our high 
                  standards of quality and value.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
                <p className="text-muted-foreground mb-2">
                  <strong>Phone:</strong> <a href="tel:+254732846105" className="text-primary hover:underline">+254732846105</a>
                </p>
                <p className="text-muted-foreground mb-2">
                  <strong>Email:</strong> <a href="mailto:info@ourustores.com" className="text-primary hover:underline">info@ourustores.com</a>
                </p>
                <p className="text-muted-foreground">
                  <strong>Business Hours:</strong> Monday to Friday: 8am — 6:00pm, Saturday: 8am — 2:00pm
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About;
