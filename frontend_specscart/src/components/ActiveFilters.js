import React from 'react';
import {
  Box,
  Chip,
  Typography,
  Button,
} from '@mui/material';
import { Clear as ClearIcon } from '@mui/icons-material';

const ActiveFilters = ({ currentFilters, onRemoveFilter, onClearAll }) => {
  const hasActiveFilters = 
    currentFilters.search ||
    currentFilters.categories?.length > 0 ||
    currentFilters.brands?.length > 0 ||
    currentFilters.minPrice ||
    currentFilters.maxPrice ||
    currentFilters.materials?.length > 0 ||
    currentFilters.shapes?.length > 0;

  if (!hasActiveFilters) {
    return null;
  }

  const getFilterLabel = (type, value) => {
    switch (type) {
      case 'search':
        return `Search: "${value}"`;
      case 'categories':
        return `Category: ${value}`;
      case 'brands':
        return `Brand: ${value}`;
      case 'minPrice':
        return `Min Price: £${value}`;
      case 'maxPrice':
        return `Max Price: £${value}`;
      case 'materials':
        return `Material: ${value}`;
      case 'shapes':
        return `Shape: ${value}`;
      default:
        return `${type}: ${value}`;
    }
  };

  const renderFilterChips = () => {
    const chips = [];

    // Search filter
    if (currentFilters.search) {
      chips.push(
        <Chip
          key="search"
          label={getFilterLabel('search', currentFilters.search)}
          onDelete={() => onRemoveFilter('search')}
          color="primary"
          variant="outlined"
          sx={{ m: 0.5 }}
        />
      );
    }

    // Category filters
    currentFilters.categories?.forEach((category) => {
      chips.push(
        <Chip
          key={`category-${category}`}
          label={getFilterLabel('categories', category)}
          onDelete={() => onRemoveFilter('categories', category)}
          color="primary"
          variant="outlined"
          sx={{ m: 0.5 }}
        />
      );
    });

    // Brand filters
    currentFilters.brands?.forEach((brand) => {
      chips.push(
        <Chip
          key={`brand-${brand}`}
          label={getFilterLabel('brands', brand)}
          onDelete={() => onRemoveFilter('brands', brand)}
          color="primary"
          variant="outlined"
          sx={{ m: 0.5 }}
        />
      );
    });

    // Price range filter
    if (currentFilters.minPrice || currentFilters.maxPrice) {
      const priceLabel = currentFilters.minPrice && currentFilters.maxPrice
        ? `Price: £${currentFilters.minPrice} - £${currentFilters.maxPrice}`
        : currentFilters.minPrice
        ? `Min Price: £${currentFilters.minPrice}`
        : `Max Price: £${currentFilters.maxPrice}`;
      
      chips.push(
        <Chip
          key="price-range"
          label={priceLabel}
          onDelete={() => {
            onRemoveFilter('minPrice');
            onRemoveFilter('maxPrice');
          }}
          color="primary"
          variant="outlined"
          sx={{ m: 0.5 }}
        />
      );
    }

    // Material filters
    currentFilters.materials?.forEach((material) => {
      chips.push(
        <Chip
          key={`material-${material}`}
          label={getFilterLabel('materials', material)}
          onDelete={() => onRemoveFilter('materials', material)}
          color="primary"
          variant="outlined"
          sx={{ m: 0.5 }}
        />
      );
    });

    // Shape filters
    currentFilters.shapes?.forEach((shape) => {
      chips.push(
        <Chip
          key={`shape-${shape}`}
          label={getFilterLabel('shapes', shape)}
          onDelete={() => onRemoveFilter('shapes', shape)}
          color="primary"
          variant="outlined"
          sx={{ m: 0.5 }}
        />
      );
    });

    return chips;
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <Typography variant="subtitle1" fontWeight="600" sx={{ mr: 2 }}>
          Active Filters:
        </Typography>
        <Button
          startIcon={<ClearIcon />}
          onClick={onClearAll}
          size="small"
          sx={{ textTransform: 'none' }}
        >
          Clear All
        </Button>
      </Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {renderFilterChips()}
      </Box>
    </Box>
  );
};

export default ActiveFilters;
