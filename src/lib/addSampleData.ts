import { supabaseAdmin } from './supabaseAdmin';

const sampleProducts = [
  // Beauty & Aesthetics
  {
    name: "Premium Face Cream",
    description: "Luxurious anti-aging face cream with natural ingredients",
    price: 2500,
    original_price: 3000,
    category: "beauty-aesthetics",
    rating: 4.8,
    reviews: 45,
    discount: 17,
    image_url: "https://picsum.photos/400/400?random=201",
    is_featured: true,
    is_new: false,
    is_on_sale: true
  },
  {
    name: "Luxury Perfume Set",
    description: "Elegant fragrance collection for special occasions",
    price: 4500,
    original_price: null,
    category: "beauty-aesthetics",
    rating: 4.9,
    reviews: 32,
    discount: 0,
    image_url: "https://picsum.photos/400/400?random=202",
    is_featured: false,
    is_new: true,
    is_on_sale: false
  },
  {
    name: "Skincare Essentials Kit",
    description: "Complete skincare routine in one package",
    price: 1800,
    original_price: 2200,
    category: "beauty-aesthetics",
    rating: 4.6,
    reviews: 28,
    discount: 18,
    image_url: "https://picsum.photos/400/400?random=203",
    is_featured: false,
    is_new: false,
    is_on_sale: true
  },

  // Confectionery
  {
    name: "Premium Chocolate Box",
    description: "Assorted premium chocolates from around the world",
    price: 850,
    original_price: null,
    category: "confectionery",
    rating: 4.7,
    reviews: 67,
    discount: 0,
    image_url: "https://picsum.photos/400/400?random=204",
    is_featured: true,
    is_new: false,
    is_on_sale: false
  },
  {
    name: "Assorted Candies",
    description: "Colorful mix of traditional and modern candies",
    price: 450,
    original_price: 500,
    category: "confectionery",
    rating: 4.5,
    reviews: 89,
    discount: 10,
    image_url: "https://picsum.photos/400/400?random=205",
    is_featured: false,
    is_new: false,
    is_on_sale: true
  },

  // Farm Inputs
  {
    name: "Organic Fertilizer 25kg",
    description: "High-quality organic fertilizer for better crop yields",
    price: 1200,
    original_price: null,
    category: "farm-inputs",
    rating: 4.8,
    reviews: 156,
    discount: 0,
    image_url: "https://picsum.photos/400/400?random=206",
    is_featured: false,
    is_new: false,
    is_on_sale: false
  },
  {
    name: "Premium Seeds Pack",
    description: "High-yield vegetable seeds for your garden",
    price: 800,
    original_price: 900,
    category: "farm-inputs",
    rating: 4.6,
    reviews: 78,
    discount: 11,
    image_url: "https://picsum.photos/400/400?random=207",
    is_featured: false,
    is_new: true,
    is_on_sale: true
  },

  // Foodstuffs
  {
    name: "Masterchef All Purpose Flour 2kg",
    description: "Premium quality flour for all your baking needs",
    price: 450,
    original_price: 500,
    category: "foodstuffs",
    rating: 4.5,
    reviews: 124,
    discount: 10,
    image_url: "https://picsum.photos/400/400?random=208",
    is_featured: true,
    is_new: false,
    is_on_sale: true
  },
  {
    name: "Premium Rice 5kg",
    description: "Long grain aromatic rice, perfect for family meals",
    price: 980,
    original_price: null,
    category: "foodstuffs",
    rating: 4.7,
    reviews: 95,
    discount: 0,
    image_url: "https://picsum.photos/400/400?random=209",
    is_featured: false,
    is_new: false,
    is_on_sale: false
  },

  // Hardware
  {
    name: "G.I Back Nut 1/2\"",
    description: "Galvanized iron back nut for plumbing applications",
    price: 70,
    original_price: 75,
    category: "hardware",
    rating: 4.8,
    reviews: 15,
    discount: 7,
    image_url: "https://picsum.photos/400/400?random=210",
    is_featured: false,
    is_new: false,
    is_on_sale: true
  },
  {
    name: "Professional Tool Set",
    description: "Complete tool set for professional and home use",
    price: 3500,
    original_price: null,
    category: "hardware",
    rating: 4.9,
    reviews: 89,
    discount: 0,
    image_url: "https://picsum.photos/400/400?random=211",
    is_featured: true,
    is_new: true,
    is_on_sale: false
  },

  // Household
  {
    name: "Premium Kitchen Set",
    description: "Complete kitchen utensil set for modern cooking",
    price: 2500,
    original_price: null,
    category: "household",
    rating: 4.8,
    reviews: 42,
    discount: 0,
    image_url: "https://picsum.photos/400/400?random=212",
    is_featured: false,
    is_new: true,
    is_on_sale: false
  },
  {
    name: "Cleaning Supplies Bundle",
    description: "Everything you need to keep your home spotless",
    price: 1200,
    original_price: 1400,
    category: "household",
    rating: 4.6,
    reviews: 67,
    discount: 14,
    image_url: "https://picsum.photos/400/400?random=213",
    is_featured: false,
    is_new: false,
    is_on_sale: true
  },

  // Stationery
  {
    name: "Premium Notebook Set",
    description: "High-quality notebooks for school and office use",
    price: 650,
    original_price: null,
    category: "stationery",
    rating: 4.7,
    reviews: 34,
    discount: 0,
    image_url: "https://picsum.photos/400/400?random=214",
    is_featured: false,
    is_new: false,
    is_on_sale: false
  },
  {
    name: "Complete Pen Collection",
    description: "Assorted pens for all your writing needs",
    price: 450,
    original_price: 500,
    category: "stationery",
    rating: 4.5,
    reviews: 78,
    discount: 10,
    image_url: "https://picsum.photos/400/400?random=215",
    is_featured: false,
    is_new: false,
    is_on_sale: true
  }
];

export const addSampleProducts = async () => {
  try {
    console.log('Adding sample products to database...');
    
    const { data, error } = await supabaseAdmin
      .from('products')
      .insert(sampleProducts);

    if (error) {
      console.error('Error adding sample products:', error);
      return { success: false, error: error.message };
    }

    console.log('Sample products added successfully:', data);
    return { 
      success: true, 
      message: `Successfully added ${sampleProducts.length} sample products to the database!`,
      count: sampleProducts.length 
    };
  } catch (error) {
    console.error('Error adding sample products:', error);
    return { success: false, error: 'Failed to add sample products' };
  }
};

// Run this function to add sample data
if (typeof window === 'undefined') {
  // Only run in Node.js environment (not in browser)
  addSampleProducts().then(result => {
    console.log(result);
  });
}
