const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// In-memory product database
let products = [
  { id: '1', name: 'Laptop', price: 999.99, category: 'Electronics', inStock: true },
  { id: '2', name: 'Phone', price: 699.99, category: 'Electronics', inStock: true },
  { id: '3', name: 'Desk Chair', price: 199.99, category: 'Furniture', inStock: false },
  { id: '4', name: 'Headphones', price: 149.99, category: 'Electronics', inStock: true },
  { id: '5', name: 'Coffee Maker', price: 89.99, category: 'Appliances', inStock: true }
];

// GET all products with filtering and sorting
router.get('/', (req, res) => {
  let filteredProducts = [...products];
  
  // Filter by category
  if (req.query.category) {
    filteredProducts = filteredProducts.filter(
      p => p.category.toLowerCase() === req.query.category.toLowerCase()
    );
  }
  
  // Filter by stock status
  if (req.query.inStock !== undefined) {
    const inStock = req.query.inStock === 'true';
    filteredProducts = filteredProducts.filter(p => p.inStock === inStock);
  }
  
  // Filter by price range
  if (req.query.minPrice) {
    filteredProducts = filteredProducts.filter(p => p.price >= parseFloat(req.query.minPrice));
  }
  if (req.query.maxPrice) {
    filteredProducts = filteredProducts.filter(p => p.price <= parseFloat(req.query.maxPrice));
  }
  
  // Sort by price
  if (req.query.sort === 'price_asc') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (req.query.sort === 'price_desc') {
    filteredProducts.sort((a, b) => b.price - a.price);
  }
  
  res.json({
    success: true,
    count: filteredProducts.length,
    data: filteredProducts
  });
});

// GET product by ID
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  
  if (!product) {
    return res.status(404).json({
      success: false,
      error: 'Product not found'
    });
  }
  
  res.json({
    success: true,
    data: product
  });
});

// POST create new product
router.post('/', (req, res) => {
  const { name, price, category, inStock } = req.body;
  
  if (!name || !price || !category) {
    return res.status(400).json({
      success: false,
      error: 'Name, price, and category are required'
    });
  }
  
  const newProduct = {
    id: uuidv4(),
    name,
    price: parseFloat(price),
    category,
    inStock: inStock !== undefined ? inStock : true
  };
  
  products.push(newProduct);
  
  res.status(201).json({
    success: true,
    data: newProduct
  });
});

// PUT update product
router.put('/:id', (req, res) => {
  const productIndex = products.findIndex(p => p.id === req.params.id);
  
  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      error: 'Product not found'
    });
  }
  
  const { name, price, category, inStock } = req.body;
  
  products[productIndex] = {
    ...products[productIndex],
    name: name || products[productIndex].name,
    price: price !== undefined ? parseFloat(price) : products[productIndex].price,
    category: category || products[productIndex].category,
    inStock: inStock !== undefined ? inStock : products[productIndex].inStock
  };
  
  res.json({
    success: true,
    data: products[productIndex]
  });
});

// DELETE product
router.delete('/:id', (req, res) => {
  const productIndex = products.findIndex(p => p.id === req.params.id);
  
  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      error: 'Product not found'
    });
  }
  
  const deletedProduct = products.splice(productIndex, 1);
  
  res.json({
    success: true,
    message: 'Product deleted successfully',
    data: deletedProduct[0]
  });
});

module.exports = router;
