const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let products = [];
let nextId = 1;

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Product CRUD API' });
});

app.post('/api/products', (req, res) => {
  const { name, price, category, description } = req.body;
  if (!name || !price) {
    return res.status(400).json({ message: 'Name and price are required' });
  }
  const newProduct = {
    id: nextId++,
    name: name,
    price: price,
    category: category || 'General',
    description: description || ''
  };
  products.push(newProduct);
  res.status(201).json({ message: 'Product created successfully', product: newProduct });
});

app.get('/api/products', (req, res) => {
  res.status(200).json({ count: products.length, products: products });
});

app.get('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.status(200).json(product);
});

app.put('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  const { name, price, category, description } = req.body;
  if (name) product.name = name;
  if (price) product.price = price;
  if (category) product.category = category;
  if (description) product.description = description;
  res.status(200).json({ message: 'Product updated successfully', product: product });
});

app.delete('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Product not found' });
  }
  const deletedProduct = products.splice(index, 1);
  res.status(200).json({ message: 'Product deleted successfully', product: deletedProduct[0] });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
