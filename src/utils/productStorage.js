const PRODUCTS_KEY = 'products';

export const getProducts = () => {
  const products = localStorage.getItem(PRODUCTS_KEY);
  return products ? JSON.parse(products) : [];
};

export const getProductById = (id) => {
  const products = getProducts();
  return products.find(product => product.id === id);
};

export const addProduct = (product) => {
  const products = getProducts();
  const newProduct = {
    ...product,
    id: Date.now().toString(),
    createdAt: new Date().toISOString()
  };
  products.push(newProduct);
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  return newProduct;
};

export const updateProduct = (id, updatedProduct) => {
  const products = getProducts();
  const index = products.findIndex(product => product.id === id);

  if (index !== -1) {
    products[index] = {
      ...products[index],
      ...updatedProduct,
      id,
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    return products[index];
  }
  return null;
};

export const deleteProduct = (id) => {
  const products = getProducts();
  const filteredProducts = products.filter(product => product.id !== id);
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(filteredProducts));
  return true;
};

export const initializeProducts = () => {
  const existingProducts = getProducts();
  if (existingProducts.length === 0) {
    const sampleProducts = [
      {
        id: '1',
        name: 'Macrame Wall Hanging',
        description: 'Elegant bohemian macrame wall hanging handwoven with natural cotton cord. Features intricate knotwork patterns and fringe details. Perfect statement piece to add warmth and texture to any living space.',
        price: 78.00,
        category: 'Wall Art',
        stock: 8,
        imageUrl: 'https://images.unsplash.com/photo-1566206091558-7f218b696731?w=400',
        createdAt: new Date().toISOString()
      },
      {
        id: '2',
        name: 'Handwoven Rattan Basket Set',
        description: 'Set of 3 natural rattan storage baskets hand-woven by skilled artisans. Eco-friendly and durable, perfect for organizing your home while adding rustic charm. Available in natural finish.',
        price: 65.00,
        category: 'Storage',
        stock: 12,
        imageUrl: 'https://images.unsplash.com/photo-1523413184730-e3c5ddb6f9b9?w=400',
        createdAt: new Date().toISOString()
      },
      {
        id: '3',
        name: 'Ceramic Planter Collection',
        description: 'Beautiful set of handcrafted ceramic planters with minimalist design. Each piece is unique with subtle variations in glaze. Drainage holes included. Ideal for succulents and small plants.',
        price: 45.00,
        category: 'Planters',
        stock: 15,
        imageUrl: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400',
        createdAt: new Date().toISOString()
      },
      {
        id: '4',
        name: 'Handmade Soy Candle Set',
        description: 'Luxury set of 3 hand-poured soy wax candles in artisan ceramic vessels. Scented with natural essential oils - lavender, vanilla, and sandalwood. Burns clean for 40+ hours each.',
        price: 52.00,
        category: 'Candles',
        stock: 20,
        imageUrl: 'https://images.unsplash.com/photo-1602874801006-95c24e034c89?w=400',
        createdAt: new Date().toISOString()
      },
      {
        id: '5',
        name: 'Woven Jute Table Runner',
        description: 'Natural jute table runner hand-woven with intricate patterns. Adds organic texture to your dining space. Machine washable and eco-friendly. Perfect for both casual and formal settings.',
        price: 38.00,
        category: 'Table Decor',
        stock: 18,
        imageUrl: 'https://images.unsplash.com/photo-1600585152915-d208bec867a1?w=400',
        createdAt: new Date().toISOString()
      },
      {
        id: '6',
        name: 'Hand-Carved Wooden Bowl',
        description: 'Stunning decorative bowl hand-carved from sustainable mango wood. Each piece showcases unique wood grain patterns. Beautiful centerpiece for console tables or dining rooms. Food-safe finish.',
        price: 95.00,
        category: 'Decorative Objects',
        stock: 6,
        imageUrl: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=400',
        createdAt: new Date().toISOString()
      },
      {
        id: '7',
        name: 'Handwoven Cotton Throw Blanket',
        description: 'Soft and cozy cotton throw blanket with traditional handwoven patterns. Perfect weight for year-round comfort. Natural dyes used for earthy color palette. Adds warmth to any couch or bed.',
        price: 72.00,
        category: 'Textiles',
        stock: 10,
        imageUrl: 'https://images.unsplash.com/photo-1574389823659-872cb978029b?w=400',
        createdAt: new Date().toISOString()
      },
      {
        id: '8',
        name: 'Terracotta Wall Planters',
        description: 'Set of 3 terracotta wall-mounted planters with aged finish. Handmade by local pottery artists. Includes mounting hardware. Perfect for creating vertical gardens or herb displays.',
        price: 58.00,
        category: 'Wall Art',
        stock: 14,
        imageUrl: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400',
        createdAt: new Date().toISOString()
      }
    ];
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(sampleProducts));
  }
};
