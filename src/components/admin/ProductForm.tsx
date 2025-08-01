import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { Product, Category } from "@/lib/supabase";
import { toast } from "sonner";
import { Eye } from "lucide-react";

interface ProductFormProps {
  product?: Product | null;
  categories: Category[];
  onClose: () => void;
  onSave: () => void;
}

const ProductForm = ({ product, categories, onClose, onSave }: ProductFormProps) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    original_price: '',
    category: '',
    rating: '5',
    reviews: '0',
    discount: '0',
    image_url: '',
    is_featured: false,
    is_new: false,
    is_on_sale: false
  });
  const [imagePreview, setImagePreview] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        description: product.description || '',
        price: product.price.toString(),
        original_price: product.original_price?.toString() || '',
        category: product.category,
        rating: product.rating.toString(),
        reviews: product.reviews.toString(),
        discount: (product.discount || 0).toString(),
        image_url: product.image_url || '',
        is_featured: product.is_featured || false,
        is_new: product.is_new || false,
        is_on_sale: product.is_on_sale || false
      });
      setImagePreview(product.image_url || '');
    } else {
      setFormData({
        name: '',
        description: '',
        price: '',
        original_price: '',
        category: '',
        rating: '5',
        reviews: '0',
        discount: '0',
        image_url: '',
        is_featured: false,
        is_new: false,
        is_on_sale: false
      });
      setImagePreview('');
    }
  }, [product]);

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const productData = {
        name: formData.name,
        description: formData.description || null,
        price: parseFloat(formData.price),
        original_price: formData.original_price ? parseFloat(formData.original_price) : null,
        image_url: formData.image_url || null,
        category: formData.category,
        rating: parseFloat(formData.rating),
        reviews: parseInt(formData.reviews),
        discount: parseFloat(formData.discount),
        is_featured: formData.is_featured,
        is_new: formData.is_new,
        is_on_sale: formData.is_on_sale,
      };

      let error;
      if (product) {
        const { error: updateError } = await supabaseAdmin
          .from('products')
          .update(productData)
          .eq('id', product.id);
        error = updateError;
      } else {
        const { error: insertError } = await supabaseAdmin
          .from('products')
          .insert([productData]);
        error = insertError;
      }

      if (error) {
        console.error('Error saving product:', error);
        toast.error('Failed to save product');
      } else {
        toast.success(product ? 'Product updated successfully' : 'Product created successfully');
        onSave();
        onClose();
      }
    } catch (error) {
      console.error('Error saving product:', error);
      toast.error('Failed to save product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{product ? "Edit Product" : "Add New Product"}</DialogTitle>
          <DialogDescription>
            {product ? "Update the product information below." : "Fill in the details to create a new product."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Product Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.slug}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="image_url">Image URL</Label>
            <div className="space-y-3">
              <Input
                id="image_url"
                value={formData.image_url}
                onChange={(e) => {
                  handleInputChange('image_url', e.target.value);
                  setImagePreview(e.target.value);
                }}
                placeholder="Enter image URL (e.g., https://picsum.photos/400/400?random=1)"
              />
              {imagePreview && (
                <Card className="w-full max-w-xs">
                  <CardContent className="p-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-16 h-16 object-cover rounded-md"
                        onError={() => setImagePreview('')}
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Image Preview</p>
                        <p className="text-xs text-muted-foreground truncate">{imagePreview}</p>
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => window.open(imagePreview, '_blank')}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
              <p className="text-xs text-muted-foreground">
                💡 Tip: Use https://picsum.photos/400/400?random=NUMBER for placeholder images
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Price (KShs) *</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => handleInputChange('price', e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="original_price">Original Price (KShs)</Label>
              <Input
                id="original_price"
                type="number"
                step="0.01"
                value={formData.original_price}
                onChange={(e) => handleInputChange('original_price', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="discount">Discount (%)</Label>
              <Input
                id="discount"
                type="number"
                min="0"
                max="100"
                value={formData.discount}
                onChange={(e) => handleInputChange('discount', e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="rating">Rating</Label>
              <Input
                id="rating"
                type="number"
                min="1"
                max="5"
                step="0.1"
                value={formData.rating}
                onChange={(e) => handleInputChange('rating', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="reviews">Reviews Count</Label>
              <Input
                id="reviews"
                type="number"
                min="0"
                value={formData.reviews}
                onChange={(e) => handleInputChange('reviews', e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-4">
            <Label>Product Tags</Label>
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="is_featured"
                  checked={formData.is_featured}
                  onCheckedChange={(checked) => handleInputChange('is_featured', !!checked)}
                />
                <Label htmlFor="is_featured">Featured Product</Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="is_on_sale"
                  checked={formData.is_on_sale}
                  onCheckedChange={(checked) => handleInputChange('is_on_sale', !!checked)}
                />
                <Label htmlFor="is_on_sale">On Sale</Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="is_new"
                  checked={formData.is_new}
                  onCheckedChange={(checked) => handleInputChange('is_new', !!checked)}
                />
                <Label htmlFor="is_new">New Product</Label>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : product ? "Update Product" : "Create Product"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ProductForm;
