# SpecsCart Assessment - E-commerce Product API

A robust Node.js API for managing e-commerce products with advanced search, filtering, and faceted navigation capabilities.

## Features

- **Flexible Product Model**: Supports dynamic attributes for different product types
- **Advanced Search**: Full-text search across product names, descriptions, and categories
- **Multi-faceted Filtering**: Filter by categories, brands, price ranges, and ratings
- **Pagination**: Efficient pagination with metadata
- **Dynamic Facets**: Real-time facet counts based on current filters
- **MongoDB Integration**: Using Mongoose ORM for flexible document storage
- **Input Validation**: Comprehensive validation using Zod schemas
- **Security**: Helmet, CORS, and rate limiting protection

## Product Data Model

Each product includes:
- Unique ID (MongoDB ObjectId)
- Name, Description, Price, Image URL
- Multiple Categories (array)
- Brand
- Dynamic Attributes (flexible key-value pairs)
- Stock Level and Rating information
- Timestamps

## API Endpoints

### Products

- `GET /products` - Search and filter products with pagination
- `GET /products/:id` - Get single product by ID
- `POST /products` - Create new product
- `PUT /products/:id` - Update product
- `DELETE /products/:id` - Delete product

### Query Parameters

- `search` - Full-text search
- `categories` - Filter by categories (array or comma-separated)
- `brands` - Filter by brands (array or comma-separated)
- `minPrice` / `maxPrice` - Price range filter
- `minRating` - Minimum rating filter
- `sortBy` - Sort field (name, price, averageRating, createdAt, updatedAt)
- `sortOrder` - Sort direction (asc, desc)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)

## Response Format

```json
{
  "products": [...],
  "pagination": {
    "currentPage": 1,
    "totalPages": 10,
    "totalProducts": 750,
    "limit": 10,
    "hasNextPage": true,
    "hasPreviousPage": false
  },
  "facets": {
    "categories": [
      { "_id": "Electronics", "count": 150 },
      { "_id": "Clothing", "count": 120 }
    ],
    "brands": [
      { "_id": "Apple", "count": 45 },
      { "_id": "Samsung", "count": 38 }
    ],
    "priceRange": {
      "minPrice": 10,
      "maxPrice": 999,
      "avgPrice": 245.67
    }
  }
}
```

## Installation

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up MongoDB (local or cloud)
4. Configure environment variables in `.env`
5. Seed the database: `npm run seed`
6. Start the server: `npm run dev`

## Database Seeding

The seeder generates 750 diverse products with:
- 28 different categories
- 28 different brands
- Price range: $10 - $1000
- Dynamic attributes based on category
- Realistic ratings and stock levels

## Development

- `npm run dev` - Start development server with nodemon
- `npm run seed` - Seed database with mock data
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm test` - Run tests

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **Zod** - Schema validation
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logger

## Project Structure

```
src/
├── app.js                 # Express app configuration
├── server.js             # Server entry point
├── config/
│   └── database.js       # MongoDB connection
├── 
```
