import { 
  createProduct, 
  findProductById, 
  updateProduct, 
  deleteProduct, 
  searchProducts,
  getAllProducts
} from '../models/productModel.js';
import { productCreateSchema, productUpdateSchema, productSearchSchema } from '../validate/productSchemaValidation.js';

/**
 * Creates a new product
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
export async function createProductHandler(req, res) {
  try {
    const result = productCreateSchema.safeParse(req.body);
    
    if (!result.success) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: result.error.issues.map(issue => issue.message) 
      });
    }
    
    const product = await createProduct(result.data);
    return res.status(201).json({ 
      message: 'Product created successfully',
      product
    });
  } catch (error) {
    console.error('Error creating product:', error);
    return res.status(500).json({ error: 'Failed to create product' });
  }
}

/**
 * Gets products with search, filtering, and pagination
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
export async function searchProductsHandler(req, res) {
  try {
    console.log('Received query parameters:', req.query);
    
    // Validate query parameters
    const result = productSearchSchema.safeParse(req.query);
    if (!result.success) {
      console.log('Validation failed:', result.error.issues);
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: result.error.issues.map(issue => issue.message) 
      });
    }
    
    console.log('Validated parameters:', result.data);
    const searchResult = await searchProducts(result.data);
    return res.json(searchResult);
  } catch (error) {
    console.error('Error searching products:', error);
    return res.status(500).json({ error: 'Failed to search products' });
  }
}

/**
 * Gets a single product by ID
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
export async function getProductHandler(req, res) {
  try {
    const product = await findProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    return res.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    return res.status(500).json({ error: 'Failed to fetch product' });
  }
}

/**
 * Updates a product
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
export async function updateProductHandler(req, res) {
  try {
    // Validate request body
    const result = productUpdateSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: result.error.issues.map(issue => issue.message) 
      });
    }
    
    const updatedProduct = await updateProduct(req.params.id, result.data);
    if (!updatedProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    return res.json({
      message: 'Product updated successfully',
      product: updatedProduct
    });
  } catch (error) {
    console.error('Error updating product:', error);
    return res.status(500).json({ error: 'Failed to update product' });
  }
}

/**
 * Deletes a product
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
export async function deleteProductHandler(req, res) {
  try {
    const deletedProduct = await deleteProduct(req.params.id);
    if (!deletedProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    return res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error deleting product:', error);
    return res.status(500).json({ error: 'Failed to delete product' });
  }
}

