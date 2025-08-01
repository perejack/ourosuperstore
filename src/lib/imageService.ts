import { supabaseAdmin } from './supabaseAdmin';

// Unsplash API for high-quality product images
const UNSPLASH_ACCESS_KEY = 'demo'; // You can get a free key from unsplash.com/developers

// Fallback image URLs for different categories using Picsum Photos (reliable, no API key needed)
const categoryImages = {
  'beauty-aesthetics': [
    'https://picsum.photos/400/400?random=1',
    'https://picsum.photos/400/400?random=2',
    'https://picsum.photos/400/400?random=3',
    'https://picsum.photos/400/400?random=4',
    'https://picsum.photos/400/400?random=5'
  ],
  'confectionery': [
    'https://picsum.photos/400/400?random=6',
    'https://picsum.photos/400/400?random=7',
    'https://picsum.photos/400/400?random=8',
    'https://picsum.photos/400/400?random=9',
    'https://picsum.photos/400/400?random=10'
  ],
  'farm-inputs': [
    'https://picsum.photos/400/400?random=11',
    'https://picsum.photos/400/400?random=12',
    'https://picsum.photos/400/400?random=13',
    'https://picsum.photos/400/400?random=14',
    'https://picsum.photos/400/400?random=15'
  ],
  'foodstuffs': [
    'https://picsum.photos/400/400?random=16',
    'https://picsum.photos/400/400?random=17',
    'https://picsum.photos/400/400?random=18',
    'https://picsum.photos/400/400?random=19',
    'https://picsum.photos/400/400?random=20'
  ],
  'hardware': [
    'https://picsum.photos/400/400?random=21',
    'https://picsum.photos/400/400?random=22',
    'https://picsum.photos/400/400?random=23',
    'https://picsum.photos/400/400?random=24',
    'https://picsum.photos/400/400?random=25'
  ],
  'household': [
    'https://picsum.photos/400/400?random=26',
    'https://picsum.photos/400/400?random=27',
    'https://picsum.photos/400/400?random=28',
    'https://picsum.photos/400/400?random=29',
    'https://picsum.photos/400/400?random=30'
  ],
  'stationery': [
    'https://picsum.photos/400/400?random=31',
    'https://picsum.photos/400/400?random=32',
    'https://picsum.photos/400/400?random=33',
    'https://picsum.photos/400/400?random=34',
    'https://picsum.photos/400/400?random=35'
  ]
};

// Product-specific image mappings using Picsum Photos
const productImageMappings = {
  // Food items
  'flour': 'https://picsum.photos/400/400?random=101',
  'masterchef': 'https://picsum.photos/400/400?random=102',
  'pembe': 'https://picsum.photos/400/400?random=103',
  'baking': 'https://picsum.photos/400/400?random=104',
  'cement': 'https://picsum.photos/400/400?random=105',
  'bamburi': 'https://picsum.photos/400/400?random=106',
  'nguvu': 'https://picsum.photos/400/400?random=107',
  
  // Hardware items
  'nut': 'https://picsum.photos/400/400?random=108',
  'bolt': 'https://picsum.photos/400/400?random=109',
  'screw': 'https://picsum.photos/400/400?random=110',
  'nail': 'https://picsum.photos/400/400?random=111',
  
  // Beauty items
  'cream': 'https://picsum.photos/400/400?random=112',
  'lotion': 'https://picsum.photos/400/400?random=113',
  'perfume': 'https://picsum.photos/400/400?random=114',
  'soap': 'https://picsum.photos/400/400?random=115',
  
  // Food items
  'porridge': 'https://picsum.photos/400/400?random=116',
  'famila': 'https://picsum.photos/400/400?random=117',
  'weaning': 'https://picsum.photos/400/400?random=118',
  
  // Kitchen items
  'kitchen': 'https://picsum.photos/400/400?random=119',
  'utensils': 'https://picsum.photos/400/400?random=120',
  'cookware': 'https://picsum.photos/400/400?random=121',
  
  // Farm inputs
  'fertilizer': 'https://picsum.photos/400/400?random=122',
  'seed': 'https://picsum.photos/400/400?random=123',
  'organic': 'https://picsum.photos/400/400?random=124',
  
  // Stationery
  'pen': 'https://picsum.photos/400/400?random=125',
  'pencil': 'https://picsum.photos/400/400?random=126',
  'notebook': 'https://picsum.photos/400/400?random=127',
  'paper': 'https://picsum.photos/400/400?random=128'
};

export const getProductImage = (productName: string, category: string): string => {
  const name = productName.toLowerCase();
  
  // First, try to find a specific product image
  for (const [keyword, imageUrl] of Object.entries(productImageMappings)) {
    if (name.includes(keyword)) {
      return imageUrl;
    }
  }
  
  // If no specific match, use category-based images
  const categoryKey = category.toLowerCase().replace(/[^a-z]/g, '-') as keyof typeof categoryImages;
  const categoryImageList = categoryImages[categoryKey] || categoryImages['household'];
  
  // Use a simple hash to consistently pick the same image for the same product
  const hash = name.split('').reduce((a, b) => {
    a = ((a << 5) - a) + b.charCodeAt(0);
    return a & a;
  }, 0);
  
  const index = Math.abs(hash) % categoryImageList.length;
  return categoryImageList[index];
};

export const updateProductImages = async () => {
  try {
    console.log('Starting to update product images...');
    
    // Fetch all products without images
    const { data: products, error } = await supabaseAdmin
      .from('products')
      .select('id, name, category, image_url')
      .or('image_url.is.null,image_url.eq.');
    
    if (error) {
      console.error('Error fetching products:', error);
      return { success: false, error: error.message };
    }
    
    if (!products || products.length === 0) {
      console.log('No products found without images');
      return { success: true, message: 'No products need image updates' };
    }
    
    console.log(`Found ${products.length} products without images`);
    
    // Update each product with an appropriate image
    const updates = products.map(product => ({
      id: product.id,
      image_url: getProductImage(product.name, product.category)
    }));
    
    // Batch update all products
    for (const update of updates) {
      const { error: updateError } = await supabaseAdmin
        .from('products')
        .update({ image_url: update.image_url })
        .eq('id', update.id);
      
      if (updateError) {
        console.error(`Error updating product ${update.id}:`, updateError);
      } else {
        console.log(`Updated image for product ${update.id}`);
      }
    }
    
    console.log('Finished updating product images');
    return { 
      success: true, 
      message: `Successfully updated images for ${updates.length} products` 
    };
    
  } catch (error) {
    console.error('Error in updateProductImages:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
};

// Function to add sample products with images for testing
export const addSampleProducts = async () => {
  const sampleProducts = [
    {
      name: "Masterchef All Purpose Flour - 2Kg",
      description: "Premium quality all-purpose flour perfect for baking and cooking",
      price: 1740,
      original_price: 1770,
      category: "foodstuffs",
      rating: 4.5,
      reviews: 24,
      discount: 2,
      is_featured: true,
      is_on_sale: true,
      image_url: getProductImage("Masterchef All Purpose Flour", "foodstuffs")
    },
    {
      name: "Bamburi Nguvu Cement - 50Kg",
      description: "High-quality cement for construction and building projects",
      price: 970,
      original_price: 985,
      category: "hardware",
      rating: 4.9,
      reviews: 56,
      discount: 2,
      is_featured: true,
      image_url: getProductImage("Bamburi Nguvu Cement", "hardware")
    },
    {
      name: "Premium Face Cream",
      description: "Moisturizing face cream for all skin types",
      price: 2500,
      original_price: 3000,
      category: "beauty-aesthetics",
      rating: 4.8,
      reviews: 45,
      discount: 17,
      is_featured: true,
      is_on_sale: true,
      image_url: getProductImage("Premium Face Cream", "beauty-aesthetics")
    },
    {
      name: "G.I Back Nut 1/2\"",
      description: "Galvanized iron back nut for plumbing applications",
      price: 70,
      original_price: 75,
      category: "hardware",
      rating: 4.8,
      reviews: 15,
      discount: 7,
      is_on_sale: true,
      image_url: getProductImage("G.I Back Nut", "hardware")
    },
    {
      name: "Famila Infant Weaning Porridge Mix",
      description: "Nutritious porridge mix for infants and toddlers",
      price: 1580,
      original_price: 3075,
      category: "foodstuffs",
      rating: 4.6,
      reviews: 32,
      discount: 49,
      is_on_sale: true,
      image_url: getProductImage("Famila Infant Weaning Porridge", "foodstuffs")
    },
    {
      name: "Premium Kitchen Set",
      description: "Complete kitchen utensil set for modern cooking",
      price: 2500,
      category: "household",
      rating: 4.8,
      reviews: 12,
      is_new: true,
      image_url: getProductImage("Premium Kitchen Set", "household")
    },
    {
      name: "Organic Fertilizer 25Kg",
      description: "Natural organic fertilizer for healthy plant growth",
      price: 1800,
      category: "farm-inputs",
      rating: 4.6,
      reviews: 8,
      is_new: true,
      image_url: getProductImage("Organic Fertilizer", "farm-inputs")
    },
    {
      name: "Beauty Care Package",
      description: "Complete beauty care set with essential products",
      price: 3200,
      category: "beauty-aesthetics",
      rating: 4.9,
      reviews: 22,
      is_new: true,
      image_url: getProductImage("Beauty Care Package", "beauty-aesthetics")
    },
    {
      name: "Office Stationery Set",
      description: "Complete office stationery set with pens, pencils, and notebooks",
      price: 1200,
      category: "stationery",
      rating: 4.7,
      reviews: 18,
      is_featured: true,
      image_url: getProductImage("Office Stationery Set", "stationery")
    },
    {
      name: "Luxury Perfume Set",
      description: "Premium fragrance collection for special occasions",
      price: 4500,
      category: "beauty-aesthetics",
      rating: 4.9,
      reviews: 32,
      is_featured: true,
      image_url: getProductImage("Luxury Perfume Set", "beauty-aesthetics")
    }
  ];

  try {
    const { data, error } = await supabaseAdmin
      .from('products')
      .insert(sampleProducts);

    if (error) {
      console.error('Error adding sample products:', error);
      return { success: false, error: error.message };
    }

    console.log('Successfully added sample products');
    return { 
      success: true, 
      message: `Successfully added ${sampleProducts.length} sample products with images` 
    };
  } catch (error) {
    console.error('Error in addSampleProducts:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
};
