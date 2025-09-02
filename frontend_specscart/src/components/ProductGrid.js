import React from 'react';
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
  Skeleton,
  Pagination,
  Stack,
  Button
} from '@mui/material';
import {
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  ShoppingCart as CartIcon,
} from '@mui/icons-material';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = React.useState(false);

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    setIsWishlisted(!isWishlisted);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    // Add to cart logic here
    console.log('Added to cart:', product.name);
  };

  return (
    <Card
      component={Link}
      to={`/product/${product._id}`}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        textDecoration: 'none',
        color: 'inherit',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4,
        },
        position: 'relative',
      }}
    >
      {/* Wishlist Button */}
      <IconButton
        onClick={handleWishlistToggle}
        sx={{
          position: 'absolute',
          top: 8,
          right: 8,
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          zIndex: 1,
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 1)',
          },
        }}
      >
        {isWishlisted ? (
          <FavoriteIcon color="error" />
        ) : (
          <FavoriteBorderIcon />
        )}
      </IconButton>

      {/* Product Image */}
      <CardMedia
        component="img"
        height="200"
        image={product.imageUrl}
        alt={product.name}
        sx={{ objectFit: 'cover' }}
      />

      {/* Sale Badge */}
      {product.originalPrice && product.price < product.originalPrice && (
        <Chip
          label={`${Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF`}
          color="error"
          size="small"
          sx={{
            position: 'absolute',
            top: 8,
            left: 8,
            zIndex: 1,
          }}
        />
      )}

      <CardContent sx={{ flexGrow: 1, p: 2 }}>
        {/* Brand */}
        <Typography variant="caption" color="text.secondary" sx={{ mb: 1 }}>
          {product.brand}
        </Typography>

        {/* Product Name */}
        <Typography
          variant="h6"
          component="h3"
          sx={{
            mb: 1,
            fontWeight: 600,
            fontSize: '1rem',
            lineHeight: 1.3,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {product.name}
        </Typography>

        {/* Categories */}
        <Box sx={{ mb: 2 }}>
          {product.categories?.slice(0, 2).map((category) => (
            <Chip
              key={category}
              label={category}
              size="small"
              variant="outlined"
              sx={{ mr: 0.5, mb: 0.5 }}
            />
          ))}
        </Box>

        {/* Price */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" color="primary" fontWeight="bold">
            £{product.price}
          </Typography>
          {product.originalPrice && product.price < product.originalPrice && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ textDecoration: 'line-through', ml: 1 }}
            >
              £{product.originalPrice}
            </Typography>
          )}
        </Box>

        {/* Rating */}
        {product.averageRating > 0 && (
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              ★ {product.averageRating.toFixed(1)} ({product.totalRatings})
            </Typography>
          </Box>
        )}

        {/* Add to Cart Button */}
        <Box sx={{ mt: 'auto' }}>
  <Button
    onClick={handleAddToCart}
    variant="contained"
    fullWidth
    startIcon={<CartIcon />}
    sx={{
      backgroundColor: '#0ab098',
      color: 'white',
      fontWeight: 'bold',
      textTransform: 'none',
      borderRadius: '12px',
      py: 1.2,
      fontSize: '1rem',
      boxShadow: '0px 4px 10px rgba(0,0,0,0.15)',
      transition: 'all 0.3s ease',
      '&:hover': {
        backgroundColor: '#1565c0',
        transform: 'translateY(-2px)',
        boxShadow: '0px 6px 14px rgba(0,0,0,0.25)',
      },
    }}
  >
    Add to Cart
  </Button>
</Box>

      </CardContent>
    </Card>
  );
};

const ProductGrid = ({ products, loading, pagination = {}, onPageChange }) => {
  // Ensure pagination has default values
  const paginationData = {
    currentPage: pagination.currentPage || 1,
    totalPages: pagination.totalPages || 1,
    totalProducts: pagination.totalProducts || products.length,
    limit: pagination.limit || 10,
    ...pagination
  };
  
  if (loading) {
    return (
      <Grid container spacing={3}>
        {Array.from(new Array(12)).map((_, index) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
            <Card sx={{ height: 400 }}>
              <Skeleton variant="rectangular" height={200} />
              <CardContent>
                <Skeleton variant="text" width="60%" />
                <Skeleton variant="text" width="100%" />
                <Skeleton variant="text" width="80%" />
                <Skeleton variant="text" width="40%" />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    );
  }

  if (products.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h5" color="text.secondary" sx={{ mb: 2 }}>
          No products found
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Try adjusting your filters or search terms
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Grid container spacing={3}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={product._id}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>

      {/* Pagination */}
      {paginationData.totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Stack spacing={2}>
            <Pagination
              count={paginationData.totalPages}
              page={paginationData.currentPage}
              onChange={(event, page) => onPageChange(page)}
              color="primary"
              size="large"
              showFirstButton
              showLastButton
            />
            <Typography variant="body2" color="text.secondary" textAlign="center">
              Showing {((paginationData.currentPage - 1) * paginationData.limit) + 1} to{' '}
              {Math.min(paginationData.currentPage * paginationData.limit, paginationData.totalProducts)} of{' '}
              {paginationData.totalProducts} products
            </Typography>
          </Stack>
        </Box>
      )}
      

    </Box>
  );
};

export default ProductGrid;
