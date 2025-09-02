import React, { useState } from 'react';
import {
  Paper,
  Typography,
  Checkbox,
  FormControlLabel,
  Slider,
  Box,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Divider,
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  FilterList as FilterIcon,
} from '@mui/icons-material';

const FilterSidebar = ({ facets, currentFilters, onUpdateFilters }) => {
  const [priceRange, setPriceRange] = useState([
    currentFilters.minPrice || 0,
    currentFilters.maxPrice || 1000,
  ]);

  const handleCategoryChange = (category) => {
    const currentCategories = currentFilters.categories || [];
    const newCategories = currentCategories.includes(category)
      ? currentCategories.filter(c => c !== category)
      : [...currentCategories, category];
    onUpdateFilters({ categories: newCategories });
  };

  const handleBrandChange = (brand) => {
    const currentBrands = currentFilters.brands || [];
    const newBrands = currentBrands.includes(brand)
      ? currentBrands.filter(b => b !== brand)
      : [...currentBrands, brand];
    onUpdateFilters({ brands: newBrands });
  };

  const handlePriceChange = (event, newValue) => {
    setPriceRange(newValue);
  };

  const handlePriceChangeCommitted = (event, newValue) => {
    onUpdateFilters({
      minPrice: newValue[0],
      maxPrice: newValue[1],
    });
  };

  const handleMaterialChange = (material) => {
    const currentMaterials = currentFilters.materials || [];
    const newMaterials = currentMaterials.includes(material)
      ? currentMaterials.filter(m => m !== material)
      : [...currentMaterials, material];
    onUpdateFilters({ materials: newMaterials });
  };

  return (
    <Paper
      sx={{
        p: 1.5,
        position: 'sticky',
        top: 20,
        width: { xs: '200px', sm: '240px', md: '260px' }, // 👈 smaller width
        minWidth: 200,
        maxWidth: 260,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
        <FilterIcon sx={{ mr: 1, fontSize: 20 }} />
        <Typography variant="subtitle1" fontWeight="600">
          Filters
        </Typography>
      </Box>

      {/* Categories */}
      <Accordion disableGutters>
        <AccordionSummary expandIcon={<ExpandMoreIcon fontSize="small" />}>
          <Typography variant="body1" fontWeight="600">Categories</Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ py: 0.5 }}>
          {facets.categories?.map((category) => (
            <FormControlLabel
              key={category._id}
              control={
                <Checkbox
                  checked={currentFilters.categories?.includes(category._id) || false}
                  onChange={() => handleCategoryChange(category._id)}
                  size="small"
                />
              }
              label={
                <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <Typography variant="body2">{category._id}</Typography>
                  <Chip label={category.count} size="small" />
                </Box>
              }
              sx={{
                width: '100%',
                mb: 0.5,
                '&:hover': { backgroundColor: '#f5f5f5', borderRadius: 1 },
              }}
            />
          ))}
        </AccordionDetails>
      </Accordion>

      <Divider sx={{ my: 1 }} />

      {/* Brands */}
      <Accordion disableGutters>
        <AccordionSummary expandIcon={<ExpandMoreIcon fontSize="small" />}>
          <Typography variant="body1" fontWeight="600">Brands</Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ py: 0.5 }}>
          {facets.brands?.map((brand) => (
            <FormControlLabel
              key={brand._id}
              control={
                <Checkbox
                  checked={currentFilters.brands?.includes(brand._id) || false}
                  onChange={() => handleBrandChange(brand._id)}
                  size="small"
                />
              }
              label={
                <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <Typography variant="body2">{brand._id}</Typography>
                  <Chip label={brand.count} size="small" />
                </Box>
              }
              sx={{
                width: '100%',
                mb: 0.5,
                '&:hover': { backgroundColor: '#f5f5f5', borderRadius: 1 },
              }}
            />
          ))}
        </AccordionDetails>
      </Accordion>

      <Divider sx={{ my: 1 }} />

      {/* Price Range */}
      <Accordion disableGutters>
        <AccordionSummary expandIcon={<ExpandMoreIcon fontSize="small" />}>
          <Typography variant="body1" fontWeight="600">Price Range</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Box sx={{ px: 1 }}>
            <Slider
              value={priceRange}
              onChange={handlePriceChange}
              onChangeCommitted={handlePriceChangeCommitted}
              valueLabelDisplay="auto"
              min={0}
              max={1000}
              step={10}
              sx={{ mb: 1 }}
            />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="caption">£{priceRange[0]}</Typography>
              <Typography variant="caption">£{priceRange[1]}</Typography>
            </Box>
          </Box>
        </AccordionDetails>
      </Accordion>

      <Divider sx={{ my: 1 }} />

      {/* Material */}
      <Accordion disableGutters>
        <AccordionSummary expandIcon={<ExpandMoreIcon fontSize="small" />}>
          <Typography variant="body1" fontWeight="600">Material</Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ py: 0.5 }}>
          {['Acetate', 'Stainless Steel', 'Titanium', 'Wood', 'Mixed Material'].map((material) => (
            <FormControlLabel
              key={material}
              control={
                <Checkbox
                  checked={currentFilters.materials?.includes(material) || false}
                  onChange={() => handleMaterialChange(material)}
                  size="small"
                />
              }
              label={<Typography variant="body2">{material}</Typography>}
              sx={{
                width: '100%',
                mb: 0.5,
                '&:hover': { backgroundColor: '#f5f5f5', borderRadius: 1 },
              }}
            />
          ))}
        </AccordionDetails>
      </Accordion>

      <Divider sx={{ my: 1 }} />

      {/* Frame Shape */}
      <Accordion disableGutters>
        <AccordionSummary expandIcon={<ExpandMoreIcon fontSize="small" />}>
          <Typography variant="body1" fontWeight="600">Frame Shape</Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ py: 0.5 }}>
          {['Round', 'Square', 'Rectangular', 'Cat-Eye', 'Pilot', 'Geometric'].map((shape) => (
            <FormControlLabel
              key={shape}
              control={
                <Checkbox
                  checked={currentFilters.shapes?.includes(shape) || false}
                  onChange={() => {
                    const currentShapes = currentFilters.shapes || [];
                    const newShapes = currentShapes.includes(shape)
                      ? currentShapes.filter(s => s !== shape)
                      : [...currentShapes, shape];
                    onUpdateFilters({ shapes: newShapes });
                  }}
                  size="small"
                />
              }
              label={<Typography variant="body2">{shape}</Typography>}
              sx={{
                width: '100%',
                mb: 0.5,
                '&:hover': { backgroundColor: '#f5f5f5', borderRadius: 1 },
              }}
            />
          ))}
        </AccordionDetails>
      </Accordion>
    </Paper>
  );
};

export default FilterSidebar;
