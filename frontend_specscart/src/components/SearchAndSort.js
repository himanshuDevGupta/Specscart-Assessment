import React, { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  Paper,
} from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';

const SearchAndSort = ({ currentFilters, onUpdateFilters, totalProducts }) => {
  const [searchTerm, setSearchTerm] = useState(currentFilters.search || '');

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm !== currentFilters.search) {
        onUpdateFilters({ search: searchTerm });
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm, currentFilters.search, onUpdateFilters]);

  const handleSortChange = (event) => {
    const [sortBy, sortOrder] = event.target.value.split('_');
    onUpdateFilters({ sortBy, sortOrder });
  };

  const getSortValue = () => {
    return `${currentFilters.sortBy}_${currentFilters.sortOrder}`;
  };

  return (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2, alignItems: 'center' }}>
        {/* Search Bar */}
        <Box sx={{ flexGrow: 1, width: '100%' }}>
          <TextField
            fullWidth
            placeholder="Search for products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
              },
            }}
          />
        </Box>

        {/* Results Count */}
        <Typography variant="body2" color="text.secondary" sx={{ minWidth: 'fit-content' }}>
          {totalProducts || 0} products found
        </Typography>

        {/* Sort Dropdown */}
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Sort by</InputLabel>
          <Select
            value={getSortValue()}
            label="Sort by"
            onChange={handleSortChange}
            sx={{ borderRadius: 2 }}
          >
            <MenuItem value="relevance_desc">Relevance</MenuItem>
            <MenuItem value="name_asc">Name A-Z</MenuItem>
            <MenuItem value="name_desc">Name Z-A</MenuItem>
            <MenuItem value="price_asc">Price: Low to High</MenuItem>
            <MenuItem value="price_desc">Price: High to Low</MenuItem>
            <MenuItem value="averageRating_desc">Highest Rated</MenuItem>
            <MenuItem value="createdAt_desc">Newest First</MenuItem>
            <MenuItem value="createdAt_asc">Oldest First</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </Paper>
  );
};

export default SearchAndSort;
