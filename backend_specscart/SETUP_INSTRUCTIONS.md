# API Setup Instructions

## Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)

## Installation
1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/specscart
   PORT=8080
   ```

3. Start the server:
   ```bash
   npm run dev
   ```

## Testing with Postman

### Create Product API
- **URL**: `http://localhost:3000/products`
- **Method**: POST
- **Headers**: `Content-Type: application/json`

**Sample Request Body:**
```json
{
  "name": "iPhone 15 Pro",
  "description": "Latest iPhone with advanced features",
  "price": 999.99,
  "imageUrl": "https://example.com/iphone15pro.jpg",
  "categories": ["smartphones", "electronics"],
  "brand": "Apple"
}
```

### Other Available Endpoints
- `GET /products` - Search and filter products
- `GET /products/:id` - Get single product
- `PUT /products/:id` - Update product
- `DELETE /products/:id` - Delete product

## Troubleshooting
1. **Database Connection**: Ensure MongoDB is running
2. **Port Issues**: Check if port 3000 is available
3. **Validation Errors**: Check the request body format
4. **Zod Errors**: Ensure all required fields are provided

## Fixed Issues
- ✅ Zod validation schema issues resolved
- ✅ JSON parsing middleware configured
- ✅ Error handling improved
- ✅ Request validation enhanced
