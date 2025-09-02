import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Container,
  Grid,
  Box,
  Typography,
  Breadcrumbs,
  Link,
  Paper,
} from '@mui/material';
import { useSearchParams } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid';
import FilterSidebar from '../components/FilterSidebar';
import SearchAndSort from '../components/SearchAndSort';
import ActiveFilters from '../components/ActiveFilters';
import { fetchProducts } from '../services/api';

const ProductListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [facets, setFacets] = useState({});
  const [pagination, setPagination] = useState({});

  // Get current filters from URL
  const currentFilters = useMemo(() => {
    const filters = {
      search: searchParams.get('search') || '',
      categories: searchParams.get('categories')?.split(',') || [],
      brands: searchParams.get('brands')?.split(',') || [],
      minPrice: searchParams.get('minPrice') ? parseFloat(searchParams.get('minPrice')) : undefined,
      maxPrice: searchParams.get('maxPrice') ? parseFloat(searchParams.get('maxPrice')) : undefined,
      minRating: searchParams.get('minRating') ? parseFloat(searchParams.get('minRating')) : undefined,
      sortBy: searchParams.get('sortBy') || 'createdAt',
      sortOrder: searchParams.get('sortOrder') || 'desc',
      page: searchParams.get('page') ? parseInt(searchParams.get('page')) : 1,
      limit: searchParams.get('limit') ? parseInt(searchParams.get('limit')) : 5,
    };
    
    // Clean up empty values
    Object.keys(filters).forEach(key => {
      if (filters[key] === '' || (Array.isArray(filters[key]) && filters[key].length === 0)) {
        delete filters[key];
      }
    });
    
  return filters;
  }, [searchParams]);

  const loadProducts = async () => {
  setLoading(true);
    try {
      const response = await fetchProducts(currentFilters);
    
      setProducts(response.products || []);
      setFacets(response.facets || {});
      
      // Set pagination data
      const paginationData = response.pagination || {};
    
      // Prefer the current page from URL filters to avoid resetting to 1
      // Derive totalPages if missing and ensure it never drops below current page
      const resolvedLimit = paginationData.limit || currentFilters.limit || 10;
      const currentPage = currentFilters.page || paginationData.currentPage || 1;
      const derivedTotalPages =
        paginationData.totalPages ||
        (paginationData.totalProducts
          ? Math.max(1, Math.ceil(paginationData.totalProducts / resolvedLimit))
          : undefined);
      const totalPages = Math.max(derivedTotalPages || 1, currentPage);

      setPagination({
        ...paginationData,
        currentPage,
        totalPages,
        totalProducts: paginationData.totalProducts || 0,
        limit: resolvedLimit,
      });
      
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const searchString = searchParams.toString();

  useEffect(() => {
  loadProducts();
  }, [searchString]);

  const updateFilters = (newFilters) => {

    const updatedParams = new URLSearchParams(searchParams);
  
    // Track if non-page filters actually changed
    let nonPageChanged = false;
  
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        if (Array.isArray(value)) {
          const existingValues = searchParams.get(key)?.split(',') || [];
          if (value.join(',') !== existingValues.join(',')) {
            nonPageChanged = key !== 'page';
          }
          if (value.length > 0) {
            updatedParams.set(key, value.join(','));
          } else {
            updatedParams.delete(key);
          }
        } else {
          if (searchParams.get(key) !== value.toString()) {
            nonPageChanged = key !== 'page';
          }
          updatedParams.set(key, value.toString());
        }
      } else {
        if (searchParams.has(key)) {
          nonPageChanged = key !== 'page';
        }
        updatedParams.delete(key);
      }
    });
  
    // Handle page param carefully
    if (newFilters.hasOwnProperty('page')) {
      if (newFilters.page === 1) {
      updatedParams.delete('page');
      } else {
      updatedParams.set('page', newFilters.page.toString());
      }
    } else if (nonPageChanged) {
      // Only reset to 1 if other filters changed
    updatedParams.delete('page');
    }
  
  setSearchParams(updatedParams);
  };

  const handlePageChange = (page) => {
  updateFilters({ page });
  window.scrollTo({ top: 0, behavior: 'smooth' });

  };

  const removeFilter = (filterType, value) => {
  const updatedParams = new URLSearchParams(searchParams);
    
    if (filterType === 'categories' || filterType === 'brands') {
      const currentValues = searchParams.get(filterType)?.split(',') || [];
      const newValues = currentValues.filter(v => v !== value);
      
      if (newValues.length > 0) {
        updatedParams.set(filterType, newValues.join(','));
      } else {
        updatedParams.delete(filterType);
      }
    } else {
      updatedParams.delete(filterType);
    }
    
    // Reset to page 1 when removing filters
    updatedParams.delete('page');
    setSearchParams(updatedParams);
  };

  const clearAllFilters = () => {
  setSearchParams({});
  };

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link color="inherit" href="/">Home</Link>
        <Typography color="text.primary">Glasses</Typography>
      </Breadcrumbs>
  
      <Typography variant="h4" component="h1" sx={{ mb: 3, fontWeight: 'bold' }}>
        Glasses
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 4 }}>
        Premium eyewear without the premium price
      </Typography>
  
      <SearchAndSort
        currentFilters={currentFilters}
        onUpdateFilters={updateFilters}
        totalProducts={pagination.totalProducts}
      />
  
      <ActiveFilters
        currentFilters={currentFilters}
        onRemoveFilter={removeFilter}
        onClearAll={clearAllFilters}
      />
  
      {/* Replace the Grid with this Box */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'nowrap',
          alignItems: 'flex-start',
          gap: 3,
        }}
      >
        <Box sx={{ flex: '0 0 260px', width: 260 }}>
          <FilterSidebar
            facets={facets}
            currentFilters={currentFilters}
            onUpdateFilters={updateFilters}
          />
        </Box>
  
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <ProductGrid
            products={products}
            loading={loading}
            pagination={pagination}
            onPageChange={handlePageChange}
          />
        </Box>
      </Box>
    </Container>
  );
};

export default ProductListing;
