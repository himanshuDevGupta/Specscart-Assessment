import express from 'express';
import { 
  createProductHandler, 
  searchProductsHandler, 
  getProductHandler, 
  updateProductHandler, 
  deleteProductHandler,
} from '../controllers/productController.js';

export const productsRouter = express.Router();

// Test endpoint to verify the backend is working
productsRouter.get('/test', (req, res) => {
  res.json({ message: 'Backend is working!', timestamp: new Date().toISOString() });
});

// GET /products - Search and filter products
productsRouter.get('/', searchProductsHandler);

// GET /products/:id - Get single product
productsRouter.get('/:id', getProductHandler);

// POST /products - Create new product
productsRouter.post('/', createProductHandler);

// PUT /products/:id - Update product
productsRouter.put('/:id', updateProductHandler);

// DELETE /products/:id - Delete product
productsRouter.delete('/:id', deleteProductHandler);
