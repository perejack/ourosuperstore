import { supabase, Product, Category } from './supabase';

export const fetchProducts = async () => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

export const fetchCategories = async () => {
  try {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name');
    
    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
};

export const fetchProductsByCategory = async (categorySlug: string) => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('category', categorySlug)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching products by category:', error);
    return [];
  }
};

export const fetchFeaturedProducts = async () => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('is_featured', true)
      .order('created_at', { ascending: false })
      .limit(6);
    
    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching featured products:', error);
    return [];
  }
};

export const fetchSaleProducts = async () => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('is_on_sale', true)
      .order('created_at', { ascending: false })
      .limit(6);
    
    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching sale products:', error);
    return [];
  }
};

export const fetchNewProducts = async () => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('is_new', true)
      .order('created_at', { ascending: false })
      .limit(6);
    
    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching new products:', error);
    return [];
  }
};

// Transform database product to match existing component interface
export const transformProduct = (product: Product) => ({
  id: product.id,
  name: product.name,
  price: product.price,
  originalPrice: product.original_price,
  rating: product.rating,
  reviews: product.reviews,
  image: product.image_url || "/api/placeholder/300/300",
  category: product.category,
  discount: product.discount,
  isNew: product.is_new,
  description: product.description
});

// Transform database category to match existing component interface
export const transformCategory = (category: Category) => ({
  id: category.id,
  name: category.name,
  slug: category.slug,
  description: category.description
});
