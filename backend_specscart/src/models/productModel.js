import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    maxlength: [255, 'Product name cannot exceed 255 characters']
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Product price is required'],
    min: [0, 'Price cannot be negative']
  },
  imageUrl: {
    type: String,
    required: [true, 'Product image URL is required'],
    trim: true
  },
  categories: [{
    type: String,
    required: [true, 'At least one category is required'],
    trim: true
  }],
  brand: {
    type: String,
    required: [true, 'Product brand is required'],
    trim: true
  },
  attributes: {
    type: Map,
    of: mongoose.Schema.Types.Mixed,
    default: {}
  },
  stockLevel: {
    type: Number,
    default: 0,
    min: [0, 'Stock level cannot be negative']
  },
  averageRating: {
    type: Number,
    default: 0,
    min: [0, 'Rating cannot be negative'],
    max: [5, 'Rating cannot exceed 5']
  },
  totalRatings: {
    type: Number,
    default: 0,
    min: [0, 'Total ratings cannot be negative']
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Create text index for full-text search
productSchema.index({
  name: 'text',
  description: 'text',
  brand: 'text',
  categories: 'text'
});

// Create indexes for efficient filtering
productSchema.index({ categories: 1 });
productSchema.index({ brand: 1 });
productSchema.index({ price: 1 });
productSchema.index({ averageRating: 1 });

export const Product = mongoose.model('Product', productSchema);

// Product operations
export async function createProduct(productData) {
  const product = new Product(productData);
  return await product.save();
}

export async function findProductById(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error('Invalid product ID format');
  }
  return await Product.findById(id);
}

export async function updateProduct(id, updates) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error('Invalid product ID format');
  }
  
  const allowedFields = ['name', 'description', 'price', 'imageUrl', 'categories', 'brand', 'attributes', 'stockLevel'];
  const filteredUpdates = {};
  
  Object.keys(updates).forEach(key => {
    if (allowedFields.includes(key)) {
      filteredUpdates[key] = updates[key];
    }
  });
  
  return await Product.findByIdAndUpdate(id, filteredUpdates, { new: true, runValidators: true });
}

export async function deleteProduct(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error('Invalid product ID format');
  }
  return await Product.findByIdAndDelete(id);
}

export async function searchProducts(options = {}) {
  const {
    search,
    categories,
    brands,
    minPrice,
    maxPrice,
    minRating,
    sortBy = 'createdAt',
    sortOrder = 'desc',
    page = 1,
    limit = 10
  } = options;

  // Build query
  const query = {};
  
  // Text search
  if (search) {
    try {
      query.$text = { $search: search };
    } catch (error) {
      console.error('Text search error:', error);
      // Fallback to regex search if text search fails
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
        { categories: { $regex: search, $options: 'i' } }
      ];
    }
  }
  
  // Category filter
  if (categories && categories.length > 0) {
    query.categories = { $in: categories };
  }
  
  // Brand filter
  if (brands && brands.length > 0) {
    query.brand = { $in: brands };
  }
  
  // Price range filter
  if (minPrice !== undefined || maxPrice !== undefined) {
    query.price = {};
    if (minPrice !== undefined) query.price.$gte = minPrice;
    if (maxPrice !== undefined) query.price.$lte = maxPrice;
  }
  
  // Rating filter
  if (minRating !== undefined) {
    query.averageRating = { $gte: minRating };
  }

  // Build sort object
  const sort = {};
  sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

  // Calculate pagination
  const skip = (page - 1) * limit;

  // Execute query
  const products = await Product.find(query)
    .sort(sort)
    .skip(skip)
    .limit(limit)
    .lean();

  // Get total count
  const totalCount = await Product.countDocuments(query);

  // Get facets for current filtered results
  const facets = await getFacets(query);

  return {
    products,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(totalCount / limit),
      totalProducts: totalCount,
      limit,
      hasNextPage: page < Math.ceil(totalCount / limit),
      hasPreviousPage: page > 1
    },
    facets
  };
}

async function getFacets(baseQuery) {
  const facets = {};
  
  // Category facets
  const categoryAggregation = await Product.aggregate([
    { $match: baseQuery },
    { $unwind: '$categories' },
    { $group: { _id: '$categories', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);
  facets.categories = categoryAggregation;

  // Brand facets
  const brandAggregation = await Product.aggregate([
    { $match: baseQuery },
    { $group: { _id: '$brand', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);
  facets.brands = brandAggregation;

  // Price range facets
  const priceStats = await Product.aggregate([
    { $match: baseQuery },
    { $group: { 
      _id: null, 
      minPrice: { $min: '$price' }, 
      maxPrice: { $max: '$price' },
      avgPrice: { $avg: '$price' }
    }}
  ]);
  facets.priceRange = priceStats[0] || { minPrice: 0, maxPrice: 0, avgPrice: 0 };

  return facets;
}

export async function getAllProducts() {
  return await Product.find().sort({ createdAt: -1 });
}
