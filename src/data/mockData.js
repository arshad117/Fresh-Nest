// Mock database for the Fresh Nest application

// Users (Buyers and Sellers)
export const users = [
  {
    id: 1,
    username: 'john_buyer',
    name: 'John Doe',
    email: 'john@example.com',
    address: '123 Main St, Anytown',
    phone: '555-123-4567',
    type: 'buyer'
  },
  {
    id: 2,
    username: 'jane_buyer',
    name: 'Jane Smith',
    email: 'jane@example.com',
    address: '456 Oak Ave, Somewhere',
    phone: '555-987-6543',
    type: 'buyer'
  },
  {
    id: 3,
    username: 'farm_fresh',
    name: 'Farm Fresh Produce',
    email: 'contact@farmfresh.com',
    address: '789 Rural Road, Countryside',
    phone: '555-111-2222',
    type: 'seller',
    description: 'Family-owned farm specializing in organic vegetables and fruits.'
  },
  {
    id: 4,
    username: 'dairy_delight',
    name: 'Dairy Delight',
    email: 'info@dairydelight.com',
    address: '101 Milk Lane, Dairyville',
    phone: '555-333-4444',
    type: 'seller',
    description: 'Premium dairy products from grass-fed cows.'
  },
  {
    id: 5,
    username: 'orchard_haven',
    name: 'Orchard Haven',
    email: 'hello@orchardhaven.com',
    address: '202 Apple Way, Fruitland',
    phone: '555-555-6666',
    type: 'seller',
    description: 'Specializing in a variety of seasonal fruits and berries.'
  }
];

// Product Categories
export const categories = [
  { id: 1, name: 'Vegetables', image: '/images/categories/vegetables.jpg' },
  { id: 2, name: 'Fruits', image: '/images/categories/fruits.jpg' },
  { id: 3, name: 'Dairy', image: '/images/categories/dairy.jpg' },
  { id: 4, name: 'Eggs', image: '/images/categories/eggs.jpg' },
  { id: 5, name: 'Honey', image: '/images/categories/honey.jpg' },
  { id: 6, name: 'Nuts', image: '/images/categories/nuts.jpg' }
];

// Products
export const products = [
  {
    id: 1,
    name: 'Fresh Organic Tomatoes',
    description: 'Vine-ripened organic tomatoes, perfect for salads and cooking.',
    price: 3.99,
    unit: 'lb',
    image: '/images/products/tomatoes.jpg',
    category_id: 1,
    seller_id: 3,
    stock: 50,
    expiry_date: '2023-07-15'
  },
  {
    id: 2,
    name: 'Organic Spinach',
    description: 'Fresh organic spinach leaves, rich in iron and vitamins.',
    price: 2.99,
    unit: 'bunch',
    image: '/images/products/spinach.jpg',
    category_id: 1,
    seller_id: 3,
    stock: 30,
    expiry_date: '2023-07-10'
  },
  {
    id: 3,
    name: 'Fresh Organic Avocados',
    description: 'Creamy, ripe avocados perfect for guacamole or toast.',
    price: 5.99,
    unit: 'each',
    image: '/images/products/avocados.jpg',
    category_id: 2,
    seller_id: 5,
    stock: 25,
    expiry_date: '2023-07-12'
  },
  {
    id: 4,
    name: 'Organic Strawberries',
    description: 'Sweet and juicy organic strawberries, freshly picked.',
    price: 4.99,
    unit: 'pint',
    image: '/images/products/strawberries.jpg',
    category_id: 2,
    seller_id: 5,
    stock: 40,
    expiry_date: '2023-07-08'
  },
  {
    id: 5,
    name: 'Farm Fresh Milk',
    description: 'Creamy whole milk from grass-fed cows, pasteurized but not homogenized.',
    price: 4.50,
    unit: 'half gallon',
    image: '/images/products/milk.jpg',
    category_id: 3,
    seller_id: 4,
    stock: 15,
    expiry_date: '2023-07-20'
  },
  {
    id: 6,
    name: 'Organic Eggs',
    description: 'Free-range organic eggs from pasture-raised chickens.',
    price: 5.99,
    unit: 'dozen',
    image: '/images/products/eggs.jpg',
    category_id: 4,
    seller_id: 3,
    stock: 20,
    expiry_date: '2023-07-25'
  },
  {
    id: 7,
    name: 'Raw Honey',
    description: 'Pure, unfiltered raw honey from local wildflowers.',
    price: 8.99,
    unit: 'jar',
    image: '/images/products/honey.jpg',
    category_id: 5,
    seller_id: 5,
    stock: 10,
    expiry_date: '2023-12-31'
  },
  {
    id: 8,
    name: 'Organic Almonds',
    description: 'Raw organic almonds, perfect for snacking or baking.',
    price: 7.99,
    unit: 'lb',
    image: '/images/products/almonds.jpg',
    category_id: 6,
    seller_id: 3,
    stock: 15,
    expiry_date: '2023-10-15'
  },
  {
    id: 9,
    name: 'Fresh Organic Carrots',
    description: 'Sweet and crunchy organic carrots, freshly harvested.',
    price: 2.49,
    unit: 'bunch',
    image: '/images/products/carrots.jpg',
    category_id: 1,
    seller_id: 3,
    stock: 35,
    expiry_date: '2023-07-18'
  },
  {
    id: 10,
    name: 'Organic Blueberries',
    description: 'Sweet and tangy organic blueberries, packed with antioxidants.',
    price: 6.99,
    unit: 'pint',
    image: '/images/products/blueberries.jpg',
    category_id: 2,
    seller_id: 5,
    stock: 20,
    expiry_date: '2023-07-09'
  },
  {
    id: 11,
    name: 'Artisanal Cheese',
    description: 'Handcrafted artisanal cheese made from grass-fed cow milk.',
    price: 9.99,
    unit: 'lb',
    image: '/images/products/cheese.jpg',
    category_id: 3,
    seller_id: 4,
    stock: 10,
    expiry_date: '2023-08-15'
  },
  {
    id: 12,
    name: 'Organic Walnuts',
    description: 'Freshly harvested organic walnuts, rich in omega-3 fatty acids.',
    price: 8.49,
    unit: 'lb',
    image: '/images/products/walnuts.jpg',
    category_id: 6,
    seller_id: 3,
    stock: 12,
    expiry_date: '2023-11-30'
  }
];

// Orders
export const orders = [
  {
    id: 1,
    buyer_id: 1,
    date: '2023-06-25',
    status: 'delivered',
    total: 22.95,
    items: [
      { product_id: 1, quantity: 2, price: 3.99 },
      { product_id: 5, quantity: 1, price: 4.50 },
      { product_id: 6, quantity: 1, price: 5.99 },
      { product_id: 2, quantity: 1, price: 2.99 }
    ]
  },
  {
    id: 2,
    buyer_id: 2,
    date: '2023-06-26',
    status: 'processing',
    total: 31.94,
    items: [
      { product_id: 3, quantity: 2, price: 5.99 },
      { product_id: 7, quantity: 1, price: 8.99 },
      { product_id: 10, quantity: 1, price: 6.99 },
      { product_id: 9, quantity: 1, price: 2.49 }
    ]
  }
];

// Cart (for active user session)
export const cart = {
  buyer_id: 1,
  items: [
    { product_id: 4, quantity: 1, price: 4.99 },
    { product_id: 8, quantity: 1, price: 7.99 }
  ],
  total: 12.98
};

// Helper functions to simulate API calls

// Get all products
export const getAllProducts = () => {
  return products;
};

// Get product by ID
export const getProductById = (id) => {
  return products.find(product => product.id === id);
};

// Get products by category
export const getProductsByCategory = (categoryId) => {
  return products.filter(product => product.category_id === categoryId);
};

// Get products by seller
export const getProductsBySeller = (sellerId) => {
  return products.filter(product => product.seller_id === sellerId);
};

// Get user by ID
export const getUserById = (id) => {
  return users.find(user => user.id === id);
};

// Get seller for a product
export const getSellerForProduct = (productId) => {
  const product = getProductById(productId);
  if (!product) return null;
  return users.find(user => user.id === product.seller_id && user.type === 'seller');
};

// Get orders for a buyer
export const getOrdersForBuyer = (buyerId) => {
  return orders.filter(order => order.buyer_id === buyerId);
};

// Get orders for a seller (orders containing their products)
export const getOrdersForSeller = (sellerId) => {
  // Get all products from this seller
  const sellerProducts = getProductsBySeller(sellerId).map(product => product.id);
  
  // Filter orders that contain at least one product from this seller
  return orders.filter(order => {
    return order.items.some(item => sellerProducts.includes(item.product_id));
  });
};

// Search products by name
export const searchProducts = (query) => {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(product => 
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery)
  );
};

// Get all categories
export const getCategories = () => {
  return categories;
};

// Add a new product
export const addProduct = (productData) => {
  // Generate a new ID (in a real app, this would be handled by the database)
  const newId = Math.max(...products.map(p => p.id)) + 1;
  
  // Create the new product object
  const newProduct = {
    id: newId,
    ...productData
  };
  
  // Add to products array
  products.push(newProduct);
  
  return newProduct;
};

// Update an existing product
export const updateProduct = (productId, updatedData) => {
  const index = products.findIndex(p => p.id === productId);
  
  if (index === -1) return null;
  
  // Update the product
  products[index] = {
    ...products[index],
    ...updatedData
  };
  
  return products[index];
};

// Delete a product
export const deleteProduct = (productId) => {
  const index = products.findIndex(p => p.id === productId);
  
  if (index === -1) return false;
  
  // Remove the product
  products.splice(index, 1);
  
  return true;
};

// Update order status
export const updateOrderStatus = (orderId, newStatus) => {
  const index = orders.findIndex(o => o.id === orderId);
  
  if (index === -1) return null;
  
  // Update the order status
  orders[index].status = newStatus;
  
  return orders[index];
};

// Add a new order
export const addOrder = (orderData) => {
  // Generate a new ID
  const newId = Math.max(...orders.map(o => o.id)) + 1;
  
  // Create the new order object
  const newOrder = {
    id: newId,
    date: new Date().toISOString().split('T')[0], // Current date in YYYY-MM-DD format
    status: 'pending',
    ...orderData
  };
  
  // Add to orders array
  orders.push(newOrder);
  
  return newOrder;
};

// Get order by ID
export const getOrderById = (orderId) => {
  return orders.find(order => order.id === orderId);
};

// Get buyer for an order
export const getBuyerForOrder = (orderId) => {
  const order = getOrderById(orderId);
  if (!order) return null;
  return users.find(user => user.id === order.buyer_id && user.type === 'buyer');
};

// Get order items with product details
export const getOrderItemsWithDetails = (orderId) => {
  const order = getOrderById(orderId);
  if (!order) return [];
  
  return order.items.map(item => {
    const product = getProductById(item.product_id);
    return {
      ...item,
      product_name: product ? product.name : 'Unknown Product',
      product_image: product ? product.image : null
    };
  });
};

// Filter orders by status
export const filterOrdersByStatus = (orders, status) => {
  if (!status || status === 'all') return orders;
  return orders.filter(order => order.status === status);
};

// Search orders by product name or buyer name
export const searchOrders = (orders, query) => {
  if (!query) return orders;
  
  const lowercaseQuery = query.toLowerCase();
  
  return orders.filter(order => {
    // Check if buyer name matches
    const buyer = users.find(user => user.id === order.buyer_id);
    if (buyer && buyer.name.toLowerCase().includes(lowercaseQuery)) return true;
    
    // Check if any product in the order matches
    return order.items.some(item => {
      const product = getProductById(item.product_id);
      return product && product.name.toLowerCase().includes(lowercaseQuery);
    });
  });
};

// Sort orders by date or total
export const sortOrders = (orders, sortBy) => {
  const ordersCopy = [...orders];
  
  switch (sortBy) {
    case 'date-asc':
      return ordersCopy.sort((a, b) => new Date(a.date) - new Date(b.date));
    case 'date-desc':
      return ordersCopy.sort((a, b) => new Date(b.date) - new Date(a.date));
    case 'total-asc':
      return ordersCopy.sort((a, b) => a.total - b.total);
    case 'total-desc':
      return ordersCopy.sort((a, b) => b.total - a.total);
    default:
      return ordersCopy;
  }
};