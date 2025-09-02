import { z } from 'zod';

// Clean, simple schemas without complex transformations
export const productCreateSchema = z.object({
  name: z.string().min(1, 'Product name is required').max(255, 'Product name cannot exceed 255 characters'),
  description: z.string().min(1, 'Product description is required'),
  price: z.number().positive('Price must be positive'),
  imageUrl: z.string().url('Please provide a valid image URL'),
  categories: z.array(z.string().min(1, 'Category cannot be empty')).min(1, 'At least one category is required'),
  brand: z.string().min(1, 'Brand is required'),
  attributes: z.record(z.any()).optional(),
  stockLevel: z.number().int().min(0, 'Stock level cannot be negative').optional(),
  averageRating: z.number().min(0).max(5, 'Rating must be between 0 and 5').optional(),
  totalRatings: z.number().int().min(0, 'Total ratings cannot be negative').optional()
});

export const productUpdateSchema = z.object({
  name: z.string().min(1, 'Product name is required').max(255, 'Product name cannot exceed 255 characters').optional(),
  description: z.string().min(1, 'Product description is required').optional(),
  price: z.number().positive('Price must be positive').optional(),
  imageUrl: z.string().url('Please provide a valid image URL').optional(),
  categories: z.array(z.string().min(1, 'Category cannot be empty')).min(1, 'At least one category is required').optional(),
  brand: z.string().min(1, 'Brand is required').optional(),
  attributes: z.record(z.any()).optional(),
  stockLevel: z.number().int().min(0, 'Stock level cannot be negative').optional(),
  averageRating: z.number().min(0).max(5, 'Rating must be between 0 and 5').optional(),
  totalRatings: z.number().int().min(0, 'Total ratings cannot be negative').optional()
}).refine(data => Object.keys(data).length > 0, {
  message: 'At least one field must be provided for update'
});

export const productSearchSchema = z.object({
  search: z.string().optional(),
  categories: z.union([
    z.string().transform(val => [val]),
    z.array(z.string())
  ]).optional(),
  brands: z.union([
    z.string().transform(val => [val]),
    z.array(z.string())
  ]).optional(),
  minPrice: z.union([
    z.string().transform(val => parseFloat(val)).refine(val => val >= 0, 'Minimum price cannot be negative'),
    z.number().min(0, 'Minimum price cannot be negative')
  ]).optional(),
  maxPrice: z.union([
    z.string().transform(val => parseFloat(val)).refine(val => val >= 0, 'Maximum price cannot be negative'),
    z.number().min(0, 'Maximum price cannot be negative')
  ]).optional(),
  minRating: z.union([
    z.string().transform(val => parseFloat(val)).refine(val => val >= 0 && val <= 5, 'Minimum rating must be between 0 and 5'),
    z.number().min(0).max(5, 'Minimum rating must be between 0 and 5')
  ]).optional(),
  sortBy: z.enum(['name', 'price', 'averageRating', 'createdAt', 'updatedAt'], {
    errorMap: () => ({ message: 'Sort by must be one of: name, price, averageRating, createdAt, updatedAt' })
  }).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc'], {
    errorMap: () => ({ message: 'Sort order must be either asc or desc' })
  }).default('desc'),
  page: z.union([
    z.string().transform(val => parseInt(val)).refine(val => Number.isInteger(val) && val >= 1, 'Page must be at least 1'),
    z.number().int().min(1, 'Page must be at least 1')
  ]).default(1),
  limit: z.union([
    z.string().transform(val => parseInt(val)).refine(val => Number.isInteger(val) && val >= 1 && val <= 100, 'Limit must be between 1 and 100'),
    z.number().int().min(1, 'Limit must be at least 1').max(100, 'Limit cannot exceed 100')
  ]).default(10)
}).refine(data => {
  if (data.minPrice !== undefined && data.maxPrice !== undefined) {
    return data.minPrice <= data.maxPrice;
  }
  return true;
}, {
  message: 'Minimum price cannot be greater than maximum price',
  path: ['minPrice']
});
