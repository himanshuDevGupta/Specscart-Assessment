# Specscart Frontend - React.js Product Listing

A modern, responsive React.js frontend for the Specscart eyewear e-commerce platform, featuring advanced product listing with filters, search, and pagination.

## 🚀 Features

### Product Listing Page
- **Visual Product Grid**: Displays products in an attractive grid layout with product images, names, and prices
- **Pagination**: Efficient pagination system showing 12 products per page with navigation controls
- **Sorting Options**: Multiple sorting options including price, name, rating, and relevance
- **Responsive Design**: Mobile-first approach with responsive grid layout

### Faceted Navigation (Filters)
- **Categories**: Multi-selection filter for product categories
- **Brands**: Multi-selection filter for product brands
- **Price Range**: Interactive slider for price filtering
- **Material**: Filter by frame materials (Acetate, Stainless Steel, Titanium, Wood, etc.)
- **Frame Shape**: Filter by frame shapes (Round, Square, Rectangular, Cat-Eye, Pilot, Geometric)
- **Dynamic Counts**: Shows product counts for each filter option
- **Real-time Updates**: Filters update product list without page reload

### Search Functionality
- **Debounced Search**: Prevents excessive API calls with 500ms debounce
- **Full-text Search**: Searches across product names and descriptions
- **Dynamic Results**: Search results update in real-time

### Active Filters Display
- **Visual Filter Chips**: Shows currently applied filters as removable chips
- **Individual Removal**: Remove specific filters with one click
- **Clear All**: Remove all filters with a single button

### URL Management (Deep Linking)
- **Query Parameters**: All filters, search terms, and pagination reflected in URL
- **Shareable Links**: Users can share specific search results
- **Browser Navigation**: Back/forward buttons work with filter changes

### Product Detail Page
- **Detailed View**: Comprehensive product information display
- **Image Gallery**: High-quality product images
- **Specifications**: Detailed product specifications
- **Add to Cart**: Shopping cart functionality
- **Wishlist**: Add/remove from wishlist

## 🛠️ Technology Stack

- **React.js 18**: Modern React with hooks and functional components
- **Material-UI (MUI)**: Professional UI components and theming
- **React Router**: Client-side routing and navigation
- **Axios**: HTTP client for API communication
- **CSS-in-JS**: Styled components with MUI's sx prop

## 📦 Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd specscart-frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Open your browser**:
   Navigate to `http://localhost:3000`

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=http://localhost:3000
```

### Backend Integration
The frontend is designed to work with the Specscart backend API. Update the API URL in `src/services/api.js` to point to your backend server.

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.js       # Main navigation header
│   ├── ProductGrid.js  # Product grid with cards
│   ├── FilterSidebar.js # Faceted navigation filters
│   ├── SearchAndSort.js # Search and sorting controls
│   └── ActiveFilters.js # Active filter display
├── pages/              # Page components
│   ├── ProductListing.js # Main product listing page
│   └── ProductDetail.js  # Product detail page
├── services/           # API and data services
│   └── api.js         # API communication layer
└── App.js             # Main application component
```

## 🎨 Design Features

### Specscart Branding
- Clean, modern design inspired by [specscart.co.uk](https://specscart.co.uk/glasses)
- Professional color scheme with blue primary colors
- Typography optimized for readability
- Consistent spacing and layout

### User Experience
- **Loading States**: Skeleton loaders for better perceived performance
- **Hover Effects**: Interactive elements with smooth transitions
- **Error Handling**: Graceful error states and fallbacks
- **Accessibility**: ARIA labels and keyboard navigation support

## 🔄 API Integration

### Product Endpoints
- `GET /products` - Search and filter products
- `GET /products/:id` - Get single product details
 

### Query Parameters
- `search` - Text search query
- `categories` - Comma-separated category IDs
- `brands` - Comma-separated brand names
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `sortBy` - Sort field (name, price, averageRating, createdAt)
- `sortOrder` - Sort direction (asc, desc)
- `page` - Page number for pagination
- `limit` - Items per page

## 🚀 Deployment

### Build for Production
```bash
npm run build
```
 
## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 600px
- **Tablet**: 600px - 960px
- **Desktop**: > 960px

## 🔧 Customization

### Theming
Modify the theme in `src/App.js`:

### Styling
Use MUI's `sx` prop for custom styling:

```javascript
<Box sx={{ 
  backgroundColor: 'primary.main',
  borderRadius: 2,
  p: 2 
}}>
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

