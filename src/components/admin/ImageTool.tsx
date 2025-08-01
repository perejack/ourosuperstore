import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Image, Upload, Plus, RefreshCw } from "lucide-react";
import { updateProductImages, addSampleProducts } from "@/lib/imageService";
import { addSampleProducts as addSampleData } from "@/lib/addSampleData";
import { toast } from "sonner";

const ImageTool = () => {
  const [loading, setLoading] = useState(false);
  const [sampleLoading, setSampleLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);

  const handleUpdateImages = async () => {
    setLoading(true);
    try {
      const result = await updateProductImages();
      if (result.success) {
        toast.success(result.message);
      } else {
        toast.error(result.error || "Failed to update images");
      }
    } catch (error) {
      console.error('Error updating images:', error);
      toast.error("An error occurred while updating images");
    } finally {
      setLoading(false);
    }
  };

  const handleAddSampleProducts = async () => {
    setSampleLoading(true);
    try {
      const result = await addSampleProducts();
      if (result.success) {
        toast.success(result.message);
      } else {
        toast.error(result.error || "Failed to add sample products");
      }
    } catch (error) {
      console.error('Error adding sample products:', error);
      toast.error("An error occurred while adding sample products");
    } finally {
      setSampleLoading(false);
    }
  };

  const handleAddSampleData = async () => {
    setDataLoading(true);
    try {
      const result = await addSampleData();
      if (result.success) {
        toast.success(result.message);
      } else {
        toast.error(result.error || "Failed to add sample data");
      }
    } catch (error) {
      console.error('Error adding sample data:', error);
      toast.error("An error occurred while adding sample data");
    } finally {
      setDataLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Image className="w-5 h-5" />
            Image Management Tools
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            {/* Update Existing Product Images */}
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <RefreshCw className="w-6 h-6 text-blue-600" />
                  <div>
                    <h3 className="font-semibold text-blue-900">Update Product Images</h3>
                    <p className="text-sm text-blue-700">
                      Automatically add images to products that don't have them
                    </p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="text-xs">Smart Matching</Badge>
                    <Badge variant="outline" className="text-xs">Category Based</Badge>
                    <Badge variant="outline" className="text-xs">High Quality</Badge>
                  </div>
                  
                  <p className="text-sm text-muted-foreground">
                    This tool will scan all products in your database and automatically assign 
                    appropriate images based on product names and categories.
                  </p>
                  
                  <Button 
                    onClick={handleUpdateImages}
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700"
                  >
                    {loading ? (
                      <>
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        Updating Images...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Update Product Images
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Add Sample Products */}
            <Card className="border-green-200 bg-green-50">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Plus className="w-6 h-6 text-green-600" />
                  <div>
                    <h3 className="font-semibold text-green-900">Add Sample Products</h3>
                    <p className="text-sm text-green-700">
                      Add pre-configured products with images for testing
                    </p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="text-xs">10 Products</Badge>
                    <Badge variant="outline" className="text-xs">All Categories</Badge>
                    <Badge variant="outline" className="text-xs">With Images</Badge>
                  </div>
                  
                  <p className="text-sm text-muted-foreground">
                    Adds sample products across all categories including featured, 
                    on-sale, and new products with high-quality images.
                  </p>
                  
                  <Button 
                    onClick={handleAddSampleProducts}
                    disabled={sampleLoading}
                    className="w-full bg-green-600 hover:bg-green-700"
                  >
                    {sampleLoading ? (
                      <>
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        Adding Products...
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 mr-2" />
                        Add Sample Products
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Add Sample Database Products */}
            <Card className="border-purple-200 bg-purple-50">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Plus className="w-6 h-6 text-purple-600" />
                  <div>
                    <h3 className="font-semibold text-purple-900">Add Sample Database Products</h3>
                    <p className="text-sm text-purple-700">
                      Add real products to database for category pages
                    </p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="text-xs">15 Products</Badge>
                    <Badge variant="outline" className="text-xs">All Categories</Badge>
                    <Badge variant="outline" className="text-xs">Editable</Badge>
                  </div>
                  
                  <p className="text-sm text-muted-foreground">
                    Adds real products to the database that will appear in category pages 
                    and can be edited through the admin panel.
                  </p>
                  
                  <Button 
                    onClick={handleAddSampleData}
                    disabled={dataLoading}
                    className="w-full bg-purple-600 hover:bg-purple-700"
                  >
                    {dataLoading ? (
                      <>
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        Adding to Database...
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 mr-2" />
                        Add to Database
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Instructions */}
          <Card className="border-yellow-200 bg-yellow-50">
            <CardContent className="p-4">
              <h4 className="font-semibold text-yellow-900 mb-2">How it works:</h4>
              <ul className="text-sm text-yellow-800 space-y-1">
                <li>• <strong>Smart Matching:</strong> Images are selected based on product names and keywords</li>
                <li>• <strong>Category Fallback:</strong> If no specific match is found, category-appropriate images are used</li>
                <li>• <strong>High Quality:</strong> All images are sourced from Unsplash for professional appearance</li>
                <li>• <strong>Consistent:</strong> Same products will always get the same image</li>
              </ul>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
};

export default ImageTool;
